import React, { useState } from 'react';
import { useCivicStore } from '../context/CivicStoreContext';
import { BadgeCheck, ArrowRight, CheckSquare, UserPlus } from 'lucide-react';

export default function AgentConsole() {
  const { activeAgent, dockets, acceptDocket, declineDocket, advanceDocket, submitAgentApplication } =
    useCivicStore();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [appForm, setAppForm] = useState({ name: '', center: '', district: 'Coimbatore' });
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const openPool = dockets.filter(
    (d) => d.status === 'SUBMITTED' && !(d.declinedByBadges || []).includes(activeAgent.badge)
  );
  const myDockets = dockets.filter((d) => d.assignedAgentBadge === activeAgent.badge);

  const totalEarned = myDockets
    .filter((d) => d.status === 'COMPLETED')
    .reduce((sum, d) => sum + d.brokerageCharge, 2480);

  const handleApply = (e) => {
    e.preventDefault();
    submitAgentApplication(appForm);
    setAppForm({ name: '', center: '', district: 'Coimbatore' });
    setShowOnboarding(false);
    setSubmittedNotice(true);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#D5CFC4] rounded-[4px] p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#1E5631] text-white font-mono text-xs rounded-[4px]">
              <BadgeCheck className="w-3.5 h-3.5" /> {activeAgent.badge}
            </span>
            <span className="text-xs text-[#525860]">{activeAgent.center}</span>
          </div>
          <h1 className="font-serif text-xl font-bold text-[#1A1C1E] mt-1">
            {activeAgent.name} — Verified CSC Field Agent
          </h1>
        </div>

        <div className="flex items-center gap-6">
          <div>
            <div className="text-[11px] font-mono uppercase text-[#525860]">Brokerage Ledger</div>
            <div className="font-mono text-lg font-bold text-[#1E5631]">₹{totalEarned}.00</div>
          </div>
          <button
            onClick={() => setShowOnboarding(!showOnboarding)}
            className="px-3.5 py-2 bg-[#FAF8F5] border border-[#1A1C1E] text-xs font-medium rounded-[4px] inline-flex items-center gap-1.5"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>New VLE Onboarding</span>
          </button>
        </div>
      </div>

      {submittedNotice && (
        <div className="bg-[#1E5631]/10 border border-[#1E5631] text-[#1E5631] px-4 py-2.5 rounded-[4px] text-xs font-medium">
          New CSC Agent KYC dossier submitted. Switch to the Admin Governance tab to review and approve.
        </div>
      )}

      {showOnboarding && (
        <form
          onSubmit={handleApply}
          className="bg-white border border-[#D5CFC4] rounded-[4px] p-5 grid grid-cols-1 md:grid-cols-4 gap-3 items-end"
        >
          <div>
            <label className="block text-[11px] font-mono uppercase text-[#525860] mb-1">Applicant Name</label>
            <input
              required
              placeholder="e.g., Priya Darshini"
              value={appForm.name}
              onChange={(e) => setAppForm({ ...appForm, name: e.target.value })}
              className="w-full border border-[#D5CFC4] rounded-[4px] px-3 py-1.5 text-xs"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase text-[#525860] mb-1">CSC Center Name</label>
            <input
              required
              placeholder="e.g., Gandhipuram e-Sevai"
              value={appForm.center}
              onChange={(e) => setAppForm({ ...appForm, center: e.target.value })}
              className="w-full border border-[#D5CFC4] rounded-[4px] px-3 py-1.5 text-xs"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase text-[#525860] mb-1">District</label>
            <input
              required
              value={appForm.district}
              onChange={(e) => setAppForm({ ...appForm, district: e.target.value })}
              className="w-full border border-[#D5CFC4] rounded-[4px] px-3 py-1.5 text-xs"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-[#1E5631] text-white text-xs font-medium rounded-[4px]"
          >
            Submit KYC to Admin
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#D5CFC4] rounded-[4px] p-5">
          <h2 className="font-serif text-lg font-bold text-[#1A1C1E] mb-3 pb-2 border-b border-[#E5E0D8]">
            Incoming Citizen Requests ({openPool.length})
          </h2>
          {openPool.length === 0 ? (
            <p className="text-xs text-[#525860] py-6 text-center">No unassigned dockets in queue.</p>
          ) : (
            <div className="space-y-3">
              {openPool.map((d) => (
                <div key={d.id} className="bg-[#FAF8F5] border border-[#D5CFC4] rounded-[4px] p-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono text-xs font-bold">{d.docketNumber}</span>
                    <span className="font-mono text-xs text-[#1E5631]">Fee: ₹{d.brokerageCharge}</span>
                  </div>
                  <div className="font-semibold text-sm text-[#1A1C1E]">{d.serviceName}</div>
                  <div className="text-xs text-[#525860] mt-1">{d.doorstepAddress}</div>
                  <div className="text-xs text-[#B45309] mt-0.5">Slot: {d.visitSlot}</div>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => acceptDocket(d.id)}
                      className="flex-1 py-1.5 bg-[#1E5631] text-white text-xs font-medium rounded-[4px]"
                    >
                      Accept Doorstep Assignment
                    </button>
                    <button
                      onClick={() => declineDocket(d.id)}
                      className="px-3.5 py-1.5 bg-white border border-[#D5CFC4] hover:border-[#B45309] text-[#B45309] text-xs font-medium rounded-[4px]"
                    >
                      Decline
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white border border-[#D5CFC4] rounded-[4px] p-5">
          <h2 className="font-serif text-lg font-bold text-[#1A1C1E] mb-3 pb-2 border-b border-[#E5E0D8]">
            Assigned Execution Workbench ({myDockets.length})
          </h2>
          <div className="space-y-3">
            {myDockets.map((d) => (
              <div key={d.id} className="bg-[#FAF8F5] border border-[#D5CFC4] rounded-[4px] p-4">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-mono text-xs font-bold">{d.docketNumber}</span>
                  <span className="font-mono text-[11px] px-2 py-0.5 bg-white border border-[#D5CFC4] rounded-[4px]">
                    {d.status}
                  </span>
                </div>
                <div className="font-semibold text-sm text-[#1A1C1E]">{d.serviceName}</div>
                <div className="text-xs text-[#525860] mb-2">Citizen: {d.citizenName}</div>

                <div className="space-y-1 mb-3">
                  {d.documents.map((doc) => (
                    <div key={doc.token} className="text-[11px] flex items-center gap-1.5 text-[#1A1C1E]">
                      <CheckSquare className="w-3.5 h-3.5 text-[#1E5631]" />
                      <span>{doc.name}</span>
                      <span className="font-mono text-[#525860]">({doc.token})</span>
                    </div>
                  ))}
                </div>

                {d.status !== 'COMPLETED' ? (
                  <button
                    onClick={() => advanceDocket(d.id)}
                    className="w-full py-1.5 bg-[#1A1C1E] text-white text-xs font-medium rounded-[4px] inline-flex items-center justify-center gap-1.5"
                  >
                    <span>Advance Workflow Stage</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <div className="text-xs font-mono text-[#1E5631] bg-[#1E5631]/10 px-3 py-1.5 rounded-[4px]">
                    Completed • Certificate {d.certificateRef}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}