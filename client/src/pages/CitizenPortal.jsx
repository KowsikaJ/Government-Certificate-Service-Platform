import React, { useState } from 'react';
import ServiceCatalog from '../components/citizen/ServiceCatalog';
import BookingDrawer from '../components/citizen/BookingDrawer';
import DocketTracker from '../components/citizen/DocketTracker';
import { useCivicStore } from '../context/CivicStoreContext';

export default function CitizenPortal() {
  const { dockets } = useCivicStore();
  const [subTab, setSubTab] = useState('catalog');
  const [bookingService, setBookingService] = useState(null);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#1A1C1E]">
            Citizen Civic Assistance Desk
          </h1>
          <p className="text-sm text-[#525860]">
            Transparent statutory & CSC brokerage rates with verified doorstep document collection.
          </p>
        </div>

        <div className="flex bg-white border border-[#D5CFC4] rounded-[4px] p-1">
          <button
            onClick={() => setSubTab('catalog')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-[4px] ${
              subTab === 'catalog' ? 'bg-[#1A1C1E] text-white' : 'text-[#525860]'
            }`}
          >
            Service Directory
          </button>
          <button
            onClick={() => setSubTab('tracker')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-[4px] ${
              subTab === 'tracker' ? 'bg-[#1A1C1E] text-white' : 'text-[#525860]'
            }`}
          >
            My Active Dockets ({dockets.length})
          </button>
        </div>
      </div>

      {subTab === 'catalog' ? (
        <ServiceCatalog onSelectService={(srv) => setBookingService(srv)} />
      ) : (
        <DocketTracker />
      )}

      {bookingService && (
        <BookingDrawer
          service={bookingService}
          onClose={() => setBookingService(null)}
          onBooked={() => {
            setBookingService(null);
            setSubTab('tracker');
          }}
        />
      )}
    </div>
  );
}