import React, { useState } from 'react';
import { useCivicStore } from '../context/CivicStoreContext';

export default function AdminGovernance() {
  const { services, agents, dockets, disputes, updateAgentStatus, updateServiceTariff, resolveDispute } =
    useCivicStore();
  const [editingId, setEditingId] = useState(null);
  const [editFee, setEditFee] = useState('');
  const [editSla, setEditSla] = useState('');

  const completedCount = dockets.filter((d) => d.status === 'COMPLETED').length;
  const kpis = [
    { label: 'Registered Citizens', value: '14,820' },
    { label: 'Verified CSC Agents', value: agents.filter((a) => a.status === 'VERIFIED').length },
    { label: 'Completion Rate', value: `${Math.round(((completedCount + 418) / (dockets.length + 418)) * 100)}%` },
    { label: 'Avg Turnaround', value: '4.2 Days' },
    { label: 'Satisfaction Score', value: '4.8 / 5.0' },
    { label: 'Monthly Active Users', value: '3,910' },
  ];

  const startEdit = (srv) => {
    setEditingId(srv.id);
    setEditFee(srv.brokerageCharge);
    setEditSla(srv.slaDays);
  };

  const saveEdit = (id) => {
    updateServiceTariff(id, editFee, editSla);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      {/* 6 KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {kpis.map((k) => (
          <div key={k.label} className="bg-white border border-[#D5CFC4] rounded-[4px] p-3.5">
            <div className="text-[11px] font-mono uppercase text-[#525860]">{k.label}</div>
            <div className="font-serif text-xl font-bold text-[#1A1C1E] mt-1">{k.value}</div>
          </div>
        ))}
      </div>

      {/* Agent KYC Verification Queue */}
      <div className="bg-white border border-[#D5CFC4] rounded-[4px] p-5">
        <h2 className="font-serif text-lg font-bold text-[#1A1C1E] mb-3 pb-2 border-b border-[#E5E0D8]">
          Service Agent KYC & Onboarding Registry
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#D5CFC4] font-mono text-[#525860]">
                <th className="py-2">Badge ID</th>
                <th className="py-2">Agent & CSC Kendra</th>
                <th className="py-2">District</th>
                <th className="py-2">Vault KYC Ref</th>
                <th className="py-2">Status</th>
                <th className="py-2 text-right">Governance Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D8]">
              {agents.map((agt) => (
                <tr key={agt.id}>
                  <td className="py-2.5 font-mono font-semibold">{agt.badge}</td>
                  <td className="py-2.5">
                    <div className="font-medium text-[#1A1C1E]">{agt.name}</div>
                    <div className="text-[#525860]">{agt.center}</div>
                  </td>
                  <td className="py-2.5">{agt.district}</td>
                  <td className="py-2.5 font-mono">{agt.kycRef}</td>
                  <td className="py-2.5">
                    <span
                      className={`px-2 py-0.5 font-mono text-[11px] rounded-[4px] ${
                        agt.status === 'VERIFIED'
                          ? 'bg-[#1E5631]/10 text-[#1E5631]'
                          : 'bg-[#B45309]/10 text-[#B45309]'
                      }`}
                    >
                      {agt.status}
                    </span>
                  </td>
                  <td className="py-2.5 text-right space-x-2">
                    {agt.status !== 'VERIFIED' && (
                      <button
                        onClick={() => updateAgentStatus(agt.id, 'VERIFIED')}
                        className="px-2.5 py-1 bg-[#1E5631] text-white rounded-[4px]"
                      >
                        Approve VLE
                      </button>
                    )}
                    {agt.status === 'PENDING' && (
                      <button
                        onClick={() => updateAgentStatus(agt.id, 'REJECTED')}
                        className="px-2.5 py-1 border border-[#D5CFC4] rounded-[4px]"
                      >
                        Reject
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Standardized Tariff & SLA Manager */}
      <div className="bg-white border border-[#D5CFC4] rounded-[4px] p-5">
        <h2 className="font-serif text-lg font-bold text-[#1A1C1E] mb-3 pb-2 border-b border-[#E5E0D8]">
          Service Tariff & SLA Rate Card
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#D5CFC4] font-mono text-[#525860]">
                <th className="py-2">Code</th>
                <th className="py-2">Certificate Service</th>
                <th className="py-2">Govt Fee</th>
                <th className="py-2">Agent Brokerage</th>
                <th className="py-2">SLA Window</th>
                <th className="py-2 text-right">Edit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D8]">
              {services.map((srv) => (
                <tr key={srv.id}>
                  <td className="py-2.5 font-mono">{srv.code}</td>
                  <td className="py-2.5 font-medium">{srv.name}</td>
                  <td className="py-2.5 font-mono">₹{srv.statutoryFee}</td>
                  <td className="py-2.5 font-mono">
                    {editingId === srv.id ? (
                      <input
                        type="number"
                        value={editFee}
                        onChange={(e) => setEditFee(e.target.value)}
                        className="w-20 border border-[#1A1C1E] rounded-[4px] px-2 py-1"
                      />
                    ) : (
                      `₹${srv.brokerageCharge}`
                    )}
                  </td>
                  <td className="py-2.5">
                    {editingId === srv.id ? (
                      <input
                        value={editSla}
                        onChange={(e) => setEditSla(e.target.value)}
                        className="w-32 border border-[#1A1C1E] rounded-[4px] px-2 py-1"
                      />
                    ) : (
                      srv.slaDays
                    )}
                  </td>
                  <td className="py-2.5 text-right">
                    {editingId === srv.id ? (
                      <button
                        onClick={() => saveEdit(srv.id)}
                        className="px-2.5 py-1 bg-[#1E5631] text-white rounded-[4px]"
                      >
                        Publish
                      </button>
                    ) : (
                      <button
                        onClick={() => startEdit(srv)}
                        className="px-2.5 py-1 border border-[#D5CFC4] rounded-[4px]"
                      >
                        Modify Rate
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Escalation & Dispute Desk */}
      <div className="bg-white border border-[#D5CFC4] rounded-[4px] p-5">
        <h2 className="font-serif text-lg font-bold text-[#1A1C1E] mb-3 pb-2 border-b border-[#E5E0D8]">
          Escalations & SLA Disputes ({disputes.length})
        </h2>
        <div className="space-y-2.5">
          {disputes.map((disp) => (
            <div
              key={disp.id}
              className="bg-[#FAF8F5] border border-[#D5CFC4] rounded-[4px] p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs"
            >
              <div>
                <span className="font-mono font-bold mr-2">{disp.id}</span>
                <span className="font-mono text-[#B45309] mr-2">[{disp.docketNumber}]</span>
                <span className="font-medium">{disp.citizenName}:</span> {disp.issue}
              </div>
              {disp.status === 'OPEN' ? (
                <button
                  onClick={() => resolveDispute(disp.id, 'Escalated to District e-Governance Manager.')}
                  className="px-3 py-1 bg-[#1A1C1E] text-white rounded-[4px]"
                >
                  Mark Resolved
                </button>
              ) : (
                <span className="font-mono text-[#1E5631]">RESOLVED</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}