const mongoose = require('mongoose');

const auditEntrySchema = new mongoose.Schema(
  {
    stage: { type: String, required: true },
    note: { type: String, required: true },
    actorRole: { type: String, enum: ['CITIZEN', 'AGENT', 'ADMIN'], required: true },
    timestamp: { type: Date, default: Date.now },
  },
  { _id: false }
);

const serviceRequestSchema = new mongoose.Schema(
  {
    docketNumber: { type: String, required: true, unique: true }, // e.g., PD-2026-8841
    citizenId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    applicantName: { type: String, required: true },
    doorstepAddress: { type: String, required: true },
    preferredVisitSlot: { type: String, required: true },
    serviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
    assignedAgentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Agent', default: null },
    status: {
      type: String,
      enum: [
        'SUBMITTED',
        'AGENT_ASSIGNED',
        'DOCUMENT_VERIFICATION',
        'GOVT_PORTAL_SUBMISSION',
        'COMPLETED',
        'REJECTED',
      ],
      default: 'SUBMITTED',
    },
    uploadedDocuments: [
      {
        label: String,
        vaultToken: String,
        verifiedByAgent: { type: Boolean, default: false },
      },
    ],
    issuedCertificateRef: { type: String, default: null },
    statutoryFeeSnapshot: { type: Number, required: true },
    brokerageChargeSnapshot: { type: Number, required: true },
    auditLog: [auditEntrySchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('ServiceRequest', serviceRequestSchema);