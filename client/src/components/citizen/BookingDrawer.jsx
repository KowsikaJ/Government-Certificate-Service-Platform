import React, { useState, useRef } from 'react';
import { useCivicStore } from '../../context/CivicStoreContext';
import { X, ShieldCheck, UploadCloud, CheckCircle2, FileText } from 'lucide-react';

export default function BookingDrawer({ service, onClose, onBooked }) {
  const { createDocket, currentUser } = useCivicStore();
  const [citizenName, setCitizenName] = useState(currentUser?.name || '');
  const [doorstepAddress, setDoorstepAddress] = useState('22, South Bazaar Street, Tirunelveli');
  const [visitSlot, setVisitSlot] = useState('Tomorrow, 10:00 AM – 11:30 AM');
  const [attachedDocs, setAttachedDocs] = useState(
    service.requiredDocuments.map((doc) => ({
      name: doc,
      token: null,
      fileName: null,
      fileSize: null,
      verified: false,
    }))
  );
  const fileInputRefs = useRef([]);

  const handleFileSelect = (index, e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formattedSize =
      file.size < 1024 * 1024
        ? `${Math.max(1, Math.round(file.size / 1024))} KB`
        : `${(file.size / (1024 * 1024)).toFixed(1)} MB`;

    setAttachedDocs((prev) =>
      prev.map((item, idx) =>
        idx === index
          ? {
              ...item,
              token: `DOC-TOK-${Math.floor(1000 + Math.random() * 8999)}`,
              fileName: file.name,
              fileSize: formattedSize,
            }
          : item
      )
    );
  };

  const allUploaded = attachedDocs.every((doc) => Boolean(doc.token));

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalizedDocs = attachedDocs.map((doc) => ({
      ...doc,
      token: doc.token || `DOC-TOK-${Math.floor(1000 + Math.random() * 8999)}`,
    }));

    const created = createDocket({
      serviceId: service.id,
      citizenName: citizenName.trim() || 'Citizen Applicant',
      doorstepAddress,
      visitSlot,
      documents: finalizedDocs,
    });
    onBooked(created);
  };

  return (
    <div className="fixed inset-0 bg-[#1A1C1E]/25 backdrop-blur-[1px] z-50 flex justify-end">
      <div className="w-full max-w-lg bg-[#F4F1EA] h-full border-l border-[#D5CFC4] p-6 overflow-y-auto flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#D5CFC4] mb-5">
            <div>
              <span className="font-mono text-xs text-[#B45309]">{service.code}</span>
              <h2 className="font-serif text-xl font-bold text-[#1A1C1E]">{service.name}</h2>
            </div>
            <button onClick={onClose} className="p-1.5 bg-white border border-[#D5CFC4] rounded-[4px]">
              <X className="w-4 h-4" />
            </button>
          </div>

          <form id="docket-form" onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase text-[#525860] mb-1">
                Applicant Full Name
              </label>
              <input
                required
                placeholder="Enter applicant full name"
                value={citizenName}
                onChange={(e) => setCitizenName(e.target.value)}
                className="w-full bg-white border border-[#D5CFC4] rounded-[4px] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#525860] mb-1">
                Doorstep Verification Address
              </label>
              <textarea
                required
                rows={2}
                value={doorstepAddress}
                onChange={(e) => setDoorstepAddress(e.target.value)}
                className="w-full bg-white border border-[#D5CFC4] rounded-[4px] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#525860] mb-1">
                Preferred CSC Agent Visit Window
              </label>
              <select
                value={visitSlot}
                onChange={(e) => setVisitSlot(e.target.value)}
                className="w-full bg-white border border-[#D5CFC4] rounded-[4px] px-3 py-2 text-sm"
              >
                <option>Tomorrow, 10:00 AM – 11:30 AM</option>
                <option>Tomorrow, 04:00 PM – 05:30 PM</option>
                <option>16 Dec 2026, 11:00 AM – 01:00 PM</option>
              </select>
            </div>

            <div className="bg-white border border-[#D5CFC4] rounded-[4px] p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase text-[#525860]">
                  Tokenized Document Vault Enclosures
                </span>
                <span className="text-[11px] text-[#1E5631] inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> PDF / JPG / PNG
                </span>
              </div>

              <div className="space-y-2.5">
                {attachedDocs.map((doc, idx) => (
                  <div
                    key={doc.name}
                    className="bg-[#FAF8F5] border border-[#E5E0D8] px-3 py-2.5 rounded-[4px]"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[#1A1C1E]">{doc.name}</span>

                      <input
                        ref={(el) => (fileInputRefs.current[idx] = el)}
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileSelect(idx, e)}
                        className="hidden"
                      />

                      <button
                        type="button"
                        onClick={() => fileInputRefs.current[idx]?.click()}
                        className={`px-2.5 py-1 rounded-[4px] text-[11px] font-medium inline-flex items-center gap-1 border transition ${
                          doc.token
                            ? 'bg-[#1E5631]/10 border-[#1E5631] text-[#1E5631]'
                            : 'bg-white border-[#D5CFC4] hover:border-[#1A1C1E] text-[#1A1C1E]'
                        }`}
                      >
                        {doc.token ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Replace File</span>
                          </>
                        ) : (
                          <>
                            <UploadCloud className="w-3.5 h-3.5" />
                            <span>Upload File</span>
                          </>
                        )}
                      </button>
                    </div>

                    {doc.token ? (
                      <div className="mt-1.5 pt-1.5 border-t border-[#E5E0D8] flex items-center justify-between text-[11px]">
                        <span className="text-[#525860] inline-flex items-center gap-1 truncate max-w-[220px]">
                          <FileText className="w-3 h-3 shrink-0" />
                          <span className="truncate">{doc.fileName}</span>
                          <span className="text-slate-400">({doc.fileSize})</span>
                        </span>
                        <span className="font-mono text-[#1E5631] font-semibold">{doc.token}</span>
                      </div>
                    ) : (
                      <div className="mt-1 text-[11px] text-[#525860]">
                        No file attached yet (or agent will scan at doorstep).
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#D5CFC4] rounded-[4px] p-4 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#525860]">Government Statutory Fee</span>
                <span className="font-mono">₹{service.statutoryFee}.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#525860]">Verified CSC Doorstep Brokerage</span>
                <span className="font-mono">₹{service.brokerageCharge}.00</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E5E0D8] font-bold text-sm">
                <span>Total Payable Upon Completion</span>
                <span className="font-mono text-[#1E5631]">
                  ₹{service.statutoryFee + service.brokerageCharge}.00
                </span>
              </div>
            </div>
          </form>
        </div>

        <div className="pt-4 border-t border-[#D5CFC4] flex items-center justify-between gap-2 mt-6">
          <span className="text-[11px] font-mono text-[#525860]">
            {attachedDocs.filter((d) => d.token).length}/{attachedDocs.length} Vault Tokens Ready
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-white border border-[#D5CFC4] text-xs font-medium rounded-[4px]"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="docket-form"
              className="px-5 py-2 bg-[#1E5631] text-white text-xs font-medium rounded-[4px]"
            >
              {allUploaded ? 'Confirm & Generate Docket' : 'Generate Docket'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}