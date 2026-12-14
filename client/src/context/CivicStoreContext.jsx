import React, { createContext, useContext, useState } from 'react';

const CivicStoreContext = createContext(null);

export const WORKFLOW_STAGES = [
  { key: 'SUBMITTED', label: 'Docket Filed' },
  { key: 'AGENT_ASSIGNED', label: 'Agent Assigned' },
  { key: 'DOCUMENT_VERIFICATION', label: 'Doorstep KYC' },
  { key: 'GOVT_PORTAL_SUBMISSION', label: 'Portal Filed' },
  { key: 'COMPLETED', label: 'Issued' },
];

const INITIAL_SERVICES = [
  {
    id: 'SRV-01',
    code: 'CIV-BIR-01',
    name: 'Birth Certificate & Delayed Entry',
    category: 'Civil Registry',
    authority: 'Municipal Corporation / Town Panchayat',
    description: 'Registration, hospital record reconciliation, and certified municipal extract issuance.',
    requiredDocuments: ['Hospital Discharge Summary', 'Parents Marriage Proof', 'Address Proof (Tokenized)'],
    statutoryFee: 50,
    brokerageCharge: 150,
    slaDays: '3–5 Working Days',
  },
  {
    id: 'SRV-02',
    code: 'REV-INC-02',
    name: 'Annual Family Income Certificate',
    category: 'Revenue & Income',
    authority: 'Taluk Revenue Office (Tahsildar)',
    description: 'Doorstep verification of salary/agriculture slips and e-District submission for educational or welfare quotas.',
    requiredDocuments: ['Family Ration Card', 'Salary Slip / VAO Village Report', 'Applicant Photo & ID Token'],
    statutoryFee: 60,
    brokerageCharge: 180,
    slaDays: '4–6 Working Days',
  },
  {
    id: 'SRV-03',
    code: 'SOC-CST-03',
    name: 'Community / Caste Certificate',
    category: 'Social Welfare',
    authority: 'Revenue Divisional Officer (RDO)',
    description: 'Lineage document compilation and digital filing for SC/ST/OBC/MBC community verification.',
    requiredDocuments: ['Parent Community Certificate', 'School Transfer Certificate', 'Ration Card'],
    statutoryFee: 60,
    brokerageCharge: 200,
    slaDays: '7–10 Working Days',
  },
  {
    id: 'SRV-04',
    code: 'REV-DOM-04',
    name: 'Nativity / Domicile Certificate',
    category: 'Revenue & Income',
    authority: 'Taluk Revenue Office',
    description: 'Continuous residence verification for state domicile quota and employment eligibility.',
    requiredDocuments: ['5-Year Residence Proof', 'School Bonafide / Voter ID', 'Self-Declaration Form'],
    statutoryFee: 60,
    brokerageCharge: 170,
    slaDays: '5–7 Working Days',
  },
  {
    id: 'SRV-05',
    code: 'IDN-PAN-05',
    name: 'PAN Card & Demographic KYC Update',
    category: 'Identity & Tax',
    authority: 'NSDL / UTIITSL & UIDAI Seva Kendra',
    description: 'New PAN allotment, name/DOB correction, and assisted biometric appointment scheduling.',
    requiredDocuments: ['Proof of Identity Token', 'Proof of Date of Birth', '2 Passport Photographs'],
    statutoryFee: 107,
    brokerageCharge: 140,
    slaDays: '5–8 Working Days',
  },
];

const INITIAL_AGENTS = [
  {
    id: 'AGT-101',
    name: 'Meenakshi Sundaram',
    badge: 'PD-VLE-TN-409',
    center: 'Tirunelveli North CSC Kendra',
    district: 'Tirunelveli',
    kycRef: 'VAULT-KYC-8821',
    status: 'VERIFIED',
    rating: 4.9,
    completedCount: 142,
  },
  {
    id: 'AGT-102',
    name: 'Karthikeyan R.',
    badge: 'PD-VLE-TN-512',
    center: 'Madurai Anna Nagar Seva',
    district: 'Madurai',
    kycRef: 'VAULT-KYC-9044',
    status: 'PENDING',
    rating: 0,
    completedCount: 0,
  },
];

const INITIAL_DOCKETS = [
  {
    id: 'REQ-1',
    docketNumber: 'PD-2026-4108',
    citizenName: 'Senthil Nathan',
    doorstepAddress: '14, Gandhi Salai, Palayamkottai, Tirunelveli',
    visitSlot: 'Tomorrow, 10:30 AM – 12:00 PM',
    serviceId: 'SRV-02',
    serviceName: 'Annual Family Income Certificate',
    statutoryFee: 60,
    brokerageCharge: 180,
    status: 'DOCUMENT_VERIFICATION',
    assignedAgentBadge: 'PD-VLE-TN-409',
    assignedAgentName: 'Meenakshi Sundaram',
    declinedByBadges: [],
    documents: [
      { name: 'Family Ration Card', token: 'DOC-TOK-7712', verified: true },
      { name: 'Salary Slip / VAO Village Report', token: 'DOC-TOK-7719', verified: true },
    ],
    certificateRef: null,
    history: [
      { stage: 'SUBMITTED', time: '12 Dec 2026, 09:15 AM', note: 'Citizen submitted request & uploaded 2 tokenized records.' },
      { stage: 'AGENT_ASSIGNED', time: '12 Dec 2026, 09:42 AM', note: 'Accepted by Meenakshi Sundaram (PD-VLE-TN-409).' },
      { stage: 'DOCUMENT_VERIFICATION', time: '13 Dec 2026, 11:10 AM', note: 'Doorstep physical verification completed at Palayamkottai.' },
    ],
  },
  {
    id: 'REQ-2',
    docketNumber: 'PD-2026-4115',
    citizenName: 'Lakshmi Narayanan',
    doorstepAddress: '88, West Car Street, Tirunelveli Town',
    visitSlot: '15 Dec 2026, 03:00 PM – 04:30 PM',
    serviceId: 'SRV-01',
    serviceName: 'Birth Certificate & Delayed Entry',
    statutoryFee: 50,
    brokerageCharge: 150,
    status: 'SUBMITTED',
    assignedAgentBadge: null,
    assignedAgentName: null,
    declinedByBadges: [],
    documents: [
      { name: 'Hospital Discharge Summary', token: 'DOC-TOK-8102', verified: false },
      { name: 'Parents Marriage Proof', token: 'DOC-TOK-8109', verified: false },
    ],
    certificateRef: null,
    history: [
      { stage: 'SUBMITTED', time: '14 Dec 2026, 10:05 AM', note: 'Awaiting verified CSC agent assignment.' },
    ],
  },
];

const INITIAL_DISPUTES = [
  {
    id: 'ESC-901',
    docketNumber: 'PD-2026-3994',
    citizenName: 'Ramesh Babu',
    issue: 'Tahsildar portal acknowledgement delayed beyond 5-day SLA.',
    status: 'OPEN',
    resolution: '',
  },
];

const formatDisplayName = (input) => {
  const base = (input || '').split('@')[0].replace(/[._-]+/g, ' ').trim();
  if (!base) return 'Citizen Applicant';
  return base
    .split(/\s+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
};

export const CivicStoreProvider = ({ children }) => {
  const [services, setServices] = useState(INITIAL_SERVICES);
  const [agents, setAgents] = useState(INITIAL_AGENTS);
  const [dockets, setDockets] = useState(INITIAL_DOCKETS);
  const [disputes, setDisputes] = useState(INITIAL_DISPUTES);
  const [currentUser, setCurrentUser] = useState(null);

  const activeAgent = agents[0];

  const loginUser = ({ email, password, role }) => {
    const cleanId = (email || '').trim().toLowerCase();

    if (role === 'ADMIN') {
      const validAdminIds = ['admin', 'admin@prajadoot.gov.in'];
      if (!validAdminIds.includes(cleanId) || password !== 'Admin@123') {
        return {
          ok: false,
          error: 'Invalid Admin credentials. Use admin@prajadoot.gov.in and Admin@123.',
        };
      }
      setCurrentUser({
        name: 'District Governance Admin',
        email: cleanId,
        role: 'ADMIN',
        ward: 'District Collectorate e-Governance Cell',
      });
      return { ok: true };
    }

    if (role === 'AGENT') {
      const validAgentIds = ['agent', 'agent@prajadoot.in', 'pd-vle-tn-409'];
      if (!validAgentIds.includes(cleanId) || password !== 'Agent@123') {
        return {
          ok: false,
          error: 'Invalid CSC Agent credentials. Use agent@prajadoot.in (or PD-VLE-TN-409) and Agent@123.',
        };
      }
      setCurrentUser({
        name: activeAgent.name,
        email: cleanId,
        role: 'AGENT',
        ward: activeAgent.center,
      });
      return { ok: true };
    }

    // Standard Citizen Login
    setCurrentUser({
      name: formatDisplayName(email),
      email,
      role: 'CITIZEN',
      ward: 'Tirunelveli District',
    });
    return { ok: true };
  };

  const registerUser = ({ name, email, role, ward }) => {
    // Self-registration creates a Citizen account; Agent applications go to Admin KYC queue first
    const resolvedName = name?.trim() ? name.trim() : formatDisplayName(email);

    if (role === 'AGENT') {
      submitAgentApplication({
        name: resolvedName,
        center: ward || 'District CSC Kendra',
        district: 'Tirunelveli',
      });
      return {
        ok: true,
        pendingApproval: true,
        message: 'Agent KYC application submitted. Access unlocks after District Admin approval.',
      };
    }

    setCurrentUser({
      name: resolvedName,
      email,
      role: 'CITIZEN',
      ward: ward || 'Tirunelveli District',
    });
    return { ok: true };
  };

  const logoutUser = () => setCurrentUser(null);

  const createDocket = (payload) => {
    const srv = services.find((s) => s.id === payload.serviceId);
    const newDocket = {
      id: `REQ-${Date.now()}`,
      docketNumber: `PD-2026-${Math.floor(4200 + Math.random() * 5000)}`,
      citizenName: payload.citizenName,
      doorstepAddress: payload.doorstepAddress,
      visitSlot: payload.visitSlot,
      serviceId: srv.id,
      serviceName: srv.name,
      statutoryFee: srv.statutoryFee,
      brokerageCharge: srv.brokerageCharge,
      status: 'SUBMITTED',
      assignedAgentBadge: null,
      assignedAgentName: null,
      declinedByBadges: [],
      documents: payload.documents,
      certificateRef: null,
      history: [
        {
          stage: 'SUBMITTED',
          time: '14 Dec 2026, Just Now',
          note: 'Docket registered with tokenized KYC enclosures.',
        },
      ],
    };
    setDockets((prev) => [newDocket, ...prev]);
    return newDocket;
  };

  const acceptDocket = (docketId) => {
    setDockets((prev) =>
      prev.map((d) =>
        d.id === docketId
          ? {
              ...d,
              status: 'AGENT_ASSIGNED',
              assignedAgentBadge: activeAgent.badge,
              assignedAgentName: activeAgent.name,
              history: [
                ...d.history,
                {
                  stage: 'AGENT_ASSIGNED',
                  time: '14 Dec 2026, Just Now',
                  note: `Accepted by ${activeAgent.name} (${activeAgent.badge}).`,
                },
              ],
            }
          : d
      )
    );
  };

  const declineDocket = (docketId) => {
    setDockets((prev) =>
      prev.map((d) =>
        d.id === docketId
          ? {
              ...d,
              declinedByBadges: [...(d.declinedByBadges || []), activeAgent.badge],
              history: [
                ...d.history,
                {
                  stage: 'SUBMITTED',
                  time: '14 Dec 2026, Just Now',
                  note: `Declined by ${activeAgent.badge}; re-queued for next available CSC agent.`,
                },
              ],
            }
          : d
      )
    );
  };

  const advanceDocket = (docketId) => {
    const order = WORKFLOW_STAGES.map((s) => s.key);
    setDockets((prev) =>
      prev.map((d) => {
        if (d.id !== docketId) return d;
        const idx = order.indexOf(d.status);
        if (idx === -1 || idx >= order.length - 1) return d;
        const nextStatus = order[idx + 1];
        const certRef =
          nextStatus === 'COMPLETED' ? `TN-GOV-CERT-${Math.floor(100000 + Math.random() * 900000)}` : null;
        return {
          ...d,
          status: nextStatus,
          certificateRef: certRef || d.certificateRef,
          documents: d.documents.map((doc) => ({ ...doc, verified: true })),
          history: [
            ...d.history,
            {
              stage: nextStatus,
              time: '14 Dec 2026, Just Now',
              note:
                nextStatus === 'COMPLETED'
                  ? `Official certificate uploaded (${certRef}).`
                  : `Stage advanced to ${nextStatus.replace(/_/g, ' ')}.`,
            },
          ],
        };
      })
    );
  };

  const submitAgentApplication = (appData) => {
    const newAgent = {
      id: `AGT-${Date.now()}`,
      name: appData.name,
      badge: `PD-VLE-TN-${Math.floor(600 + Math.random() * 399)}`,
      center: appData.center,
      district: appData.district,
      kycRef: `VAULT-KYC-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'PENDING',
      rating: 0,
      completedCount: 0,
    };
    setAgents((prev) => [newAgent, ...prev]);
  };

  const updateAgentStatus = (agentId, status) => {
    setAgents((prev) => prev.map((a) => (a.id === agentId ? { ...a, status } : a)));
  };

  const updateServiceTariff = (serviceId, brokerageCharge, slaDays) => {
    setServices((prev) =>
      prev.map((s) => (s.id === serviceId ? { ...s, brokerageCharge: Number(brokerageCharge), slaDays } : s))
    );
  };

  const raiseDispute = (docketNumber, citizenName, issue) => {
    setDisputes((prev) => [
      {
        id: `ESC-${Math.floor(910 + Math.random() * 89)}`,
        docketNumber,
        citizenName,
        issue,
        status: 'OPEN',
        resolution: '',
      },
      ...prev,
    ]);
  };

  const resolveDispute = (id, resolution) => {
    setDisputes((prev) =>
      prev.map((disp) => (disp.id === id ? { ...disp, status: 'RESOLVED', resolution } : disp))
    );
  };

  return (
    <CivicStoreContext.Provider
      value={{
        services,
        agents,
        activeAgent,
        dockets,
        disputes,
        currentUser,
        loginUser,
        registerUser,
        logoutUser,
        createDocket,
        acceptDocket,
        declineDocket,
        advanceDocket,
        submitAgentApplication,
        updateAgentStatus,
        updateServiceTariff,
        raiseDispute,
        resolveDispute,
      }}
    >
      {children}
    </CivicStoreContext.Provider>
  );
};

export const useCivicStore = () => useContext(CivicStoreContext);