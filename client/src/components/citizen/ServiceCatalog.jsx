import React, { useState } from 'react';
import { useCivicStore } from '../../context/CivicStoreContext';
import { FileCheck2, Clock, IndianRupee, ArrowUpRight } from 'lucide-react';

export default function ServiceCatalog({ onSelectService }) {
  const { services } = useCivicStore();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Civil Registry', 'Revenue & Income', 'Social Welfare', 'Identity & Tax'];
  const filtered =
    selectedCategory === 'All' ? services : services.filter((s) => s.category === selectedCategory);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3 border-b border-[#D5CFC4]">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-[4px] border transition ${
                selectedCategory === cat
                  ? 'bg-[#1E5631] text-white border-[#1E5631]'
                  : 'bg-white text-[#1A1C1E] border-[#D5CFC4] hover:border-[#1E5631]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <span className="text-xs font-mono text-[#525860]">
          STANDARDIZED CSC TARIFF SCHEDULE • {filtered.length} SERVICES
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((srv) => (
          <div
            key={srv.id}
            className="bg-white border border-[#D5CFC4] rounded-[4px] p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[11px] px-2 py-0.5 bg-[#F4F1EA] border border-[#D5CFC4] text-[#1A1C1E] rounded-[4px]">
                  {srv.code}
                </span>
                <span className="text-xs font-medium text-[#B45309]">{srv.category}</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1A1C1E] mb-1">{srv.name}</h3>
              <p className="text-xs text-[#525860] mb-3">Issuing Authority: {srv.authority}</p>
              <p className="text-sm text-[#1A1C1E] leading-relaxed mb-4">{srv.description}</p>

              <div className="bg-[#FAF8F5] border border-[#E5E0D8] rounded-[4px] p-3 mb-4">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#525860] mb-1.5">
                  Mandatory Checklist
                </div>
                <ul className="space-y-1">
                  {srv.requiredDocuments.map((doc) => (
                    <li key={doc} className="text-xs text-[#1A1C1E] flex items-center gap-1.5">
                      <FileCheck2 className="w-3.5 h-3.5 text-[#1E5631] shrink-0" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5E0D8] flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-1 text-sm font-mono font-semibold text-[#1A1C1E]">
                  <IndianRupee className="w-3.5 h-3.5" />
                  <span>{srv.statutoryFee + srv.brokerageCharge} Total</span>
                  <span className="text-[11px] font-normal text-[#525860]">
                    (₹{srv.statutoryFee} Govt + ₹{srv.brokerageCharge} Agent)
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs text-[#525860] mt-0.5">
                  <Clock className="w-3 h-3" />
                  <span>SLA: {srv.slaDays}</span>
                </div>
              </div>

              <button
                onClick={() => onSelectService(srv)}
                className="px-3.5 py-2 bg-[#1E5631] hover:bg-[#164225] text-white text-xs font-medium rounded-[4px] inline-flex items-center gap-1.5 transition"
              >
                <span>Request Assistance</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}