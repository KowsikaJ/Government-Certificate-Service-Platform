import React from 'react';
import { X, Printer, Award } from 'lucide-react';

export default function ReceiptModal({ docket, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white border-2 border-[#1A1C1E] rounded-[4px] max-w-lg w-full p-6">
        <div className="flex items-start justify-between border-b-2 border-[#1A1C1E] pb-3 mb-4">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#1E5631]">
              PRAJADOOT CIVIC DESK • OFFICIAL ACKNOWLEDGEMENT
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1A1C1E]">
              {docket.status === 'COMPLETED' ? 'Issued Certificate Extract & Receipt' : 'Standardized Tariff Receipt'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 border border-[#D5CFC4] rounded-[4px]">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2 text-xs mb-4">
          <div className="flex justify-between">
            <span className="text-[#525860]">Docket Reference:</span>
            <span className="font-mono font-bold">{docket.docketNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#525860]">Applicant Name:</span>
            <span className="font-medium">{docket.citizenName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#525860]">Service Category:</span>
            <span className="font-medium">{docket.serviceName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#525860]">Assigned VLE Agent:</span>
            <span className="font-mono">{docket.assignedAgentBadge || 'Pending Assignment'}</span>
          </div>
          {docket.certificateRef && (
            <div className="mt-3 p-3 bg-[#1E5631]/10 border border-[#1E5631] rounded-[4px] flex items-center gap-2 text-[#1E5631]">
              <Award className="w-5 h-5 shrink-0" />
              <div>
                <div className="font-bold">Official Portal Certificate Issued</div>
                <div className="font-mono text-[11px]">Registry Ref: {docket.certificateRef}</div>
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-b border-[#D5CFC4] py-3 my-3 text-xs space-y-1">
          <div className="flex justify-between">
            <span>Statutory Government Fee</span>
            <span className="font-mono">₹{docket.statutoryFee}.00</span>
          </div>
          <div className="flex justify-between">
            <span>CSC Doorstep Assistance Fee</span>
            <span className="font-mono">₹{docket.brokerageCharge}.00</span>
          </div>
          <div className="flex justify-between font-bold text-sm pt-1">
            <span>Total Standardized Charge</span>
            <span className="font-mono">₹{docket.statutoryFee + docket.brokerageCharge}.00</span>
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <button
            onClick={() => window.print()}
            className="px-3.5 py-1.5 bg-[#1A1C1E] text-white text-xs rounded-[4px] inline-flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Ledger Copy</span>
          </button>
        </div>
      </div>
    </div>
  );
}