const ServiceRequest = require('../models/ServiceRequest');
const Service = require('../models/Service');

const WORKFLOW_ORDER = [
  'SUBMITTED',
  'AGENT_ASSIGNED',
  'DOCUMENT_VERIFICATION',
  'GOVT_PORTAL_SUBMISSION',
  'COMPLETED',
];

exports.createDocket = async (req, res) => {
  try {
    const { serviceId, applicantName, doorstepAddress, preferredVisitSlot, uploadedDocuments } = req.body;
    const service = await Service.findById(serviceId);
    if (!service) return res.status(404).json({ message: 'Requested service not found.' });

    const docketNumber = `PD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const docket = await ServiceRequest.create({
      docketNumber,
      citizenId: req.user.id,
      applicantName,
      doorstepAddress,
      preferredVisitSlot,
      serviceId: service._id,
      uploadedDocuments,
      statutoryFeeSnapshot: service.statutoryFee,
      brokerageChargeSnapshot: service.brokerageCharge,
      auditLog: [
        {
          stage: 'SUBMITTED',
          note: 'Citizen docket registered with tokenized supporting records.',
          actorRole: 'CITIZEN',
        },
      ],
    });

    res.status(201).json(docket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.advanceDocketStage = async (req, res) => {
  try {
    const { id } = req.params;
    const { note, issuedCertificateRef } = req.body;
    const docket = await ServiceRequest.findById(id);
    if (!docket) return res.status(404).json({ message: 'Docket not found.' });

    const currentIdx = WORKFLOW_ORDER.indexOf(docket.status);
    if (currentIdx === -1 || currentIdx >= WORKFLOW_ORDER.length - 1) {
      return res.status(400).json({ message: 'Docket cannot be advanced further.' });
    }

    const nextStage = WORKFLOW_ORDER[currentIdx + 1];
    docket.status = nextStage;
    if (nextStage === 'COMPLETED' && issuedCertificateRef) {
      docket.issuedCertificateRef = issuedCertificateRef;
    }
    docket.auditLog.push({
      stage: nextStage,
      note: note || `Stage updated to ${nextStage} by verified CSC agent.`,
      actorRole: 'AGENT',
    });

    await docket.save();
    res.json(docket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};