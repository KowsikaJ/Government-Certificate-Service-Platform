import React, { useState } from 'react';
import { useCivicStore, WORKFLOW_STAGES } from '../../context/CivicStoreContext';
import { CheckCircle2, FileText, AlertTriangle } from 'lucide-react';
import ReceiptModal from './ReceiptModal';

export default function DocketTracker() {
  const { dockets, raiseDispute } = useCivicStore();
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [escalatedId, setEscalatedId] = useState(null);

  const handleEscalate = (docket) => {
    raiseDispute(docket.docketNumber, docket.citizenName, 'Citizen requested SLA & officer status audit.');
    setEscalatedId(docket.id);
  };

  return (
    <div className="space-y-4">
      {dockets.map((docket) => {
        const currentIdx = WORKFLOW_STAGES.findIndex((s) => s.key === docket.status);
        return (
          <div key={docket.id} className="bg-white border border-[#D5CFC4] rounded-[4px] p-5">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#E5E0D8]">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#1A1C1E] text-white rounded-[4px]">
                    {docket.docketNumber}
                  </span>
                  <span className="text-xs font-mono text-[#1E5631]">
                    {docket.assignedAgentBadge
                      ? `Agent: ${docket.assignedAgentName} (${docket.assignedAgentBadge})`
                      : 'Awaiting Verified CSC Agent'}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#1A1C1E] mt-1.5">
                  {docket.serviceName}
                </h3>
                <p className="text-xs text-[#525860]">
                  Applicant: {docket.citizenName} • Visit: {docket.visitSlot}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedReceipt(docket)}
                  className="px-3 py-1.5 bg-[#FAF8F5] border border-[#D5CFC4] hover:border-[#1A1C1E] text-xs font-medium rounded-[4px] inline-flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{docket.status === 'COMPLETED' ? 'View Certificate & Receipt' : 'Fee Receipt'}</span>
                </button>
                {docket.status !== 'COMPLETED' && (
                  <button
                    onClick={() => handleEscalate(docket)}
                    disabled={escalatedId === docket.id}
                    className="px-3 py-1.5 bg-white border border-[#B45309] text-[#B45309] text-xs font-medium rounded-[4px] inline-flex items-center gap-1"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>{escalatedId === docket.id ? 'Escalated' : 'Flag SLA'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* 5-Stage Gazette Stepper */}
            <div className="grid grid-cols-5 gap-2 my-4">
              {WORKFLOW_STAGES.map((stage, idx) => {
                const done = idx <= currentIdx;
                return (
                  <div
                    key={stage.key}
                    className={`p-2 rounded-[4px] border text-xs ${
                      done
                        ? 'bg-[#1E5631]/10 border-[#1E5631] text-[#1E5631] font-semibold'
                        : 'bg-[#FAF8F5] border-[#E5E0D8] text-[#525860]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] mb-0.5">
                      <span>0{idx + 1}</span>
                      {done && <CheckCircle2 className="w-3 h-3" />}
                    </div>
                    <div className="truncate">{stage.label}</div>
                  </div>
                );
              })}
            </div>

            <div className="bg-[#FAF8F5] border border-[#E5E0D8] rounded-[4px] p-3">
              <div className="text-[11px] font-mono uppercase text-[#525860] mb-1">Latest Audit Entry</div>
              <div className="text-xs text-[#1A1C1E]">
                <span className="font-mono text-[#525860]">
                  [{docket.history[docket.history.length - 1].time}]
                </span>{' '}
                {docket.history[docket.history.length - 1].note}
              </div>
            </div>
          </div>
        );
      })}

      {selectedReceipt && (
        <ReceiptModal docket={selectedReceipt} onClose={() => setSelectedReceipt(null)} />
      )}
    </div>
  );
}