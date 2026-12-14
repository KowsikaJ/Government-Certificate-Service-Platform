import React, { useState, useEffect } from 'react';
import { CivicStoreProvider, useCivicStore } from './context/CivicStoreContext';
import CitizenPortal from './pages/CitizenPortal';
import AgentConsole from './pages/AgentConsole';
import AdminGovernance from './pages/AdminGovernance';
import AuthModal from './components/common/AuthModal';
import { Landmark, UserCheck, LogOut } from 'lucide-react';

function PortalShell() {
  const { currentUser, logoutUser } = useCivicStore();
  const [showAuthModal, setShowAuthModal] = useState(false);

  const userRole = currentUser?.role || 'CITIZEN';

  const roleBadgeLabel = {
    CITIZEN: 'Citizen Desk',
    AGENT: 'Verified Agent Console',
    ADMIN: 'Admin Governance',
  }[userRole];

  return (
    <div
      style={{
        background:
          'radial-gradient(circle at 18% 72%, rgba(20, 70, 200, 0.22) 0%, transparent 48%), radial-gradient(circle at 82% 24%, rgba(26, 98, 232, 0.24) 0%, transparent 52%), radial-gradient(circle at 75% 88%, rgba(21, 73, 209, 0.18) 0%, transparent 45%), linear-gradient(135deg, #D8E6FA 0%, #C6DCFA 48%, #E1ECFD 100%)',
      }}
      className="min-h-screen text-[#1A1C1E] font-sans"
    >
      <header className="bg-white/95 backdrop-blur-sm border-b-2 border-[#1E88F5]/30 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1E88F5] text-white rounded-[10px] flex items-center justify-center shadow-sm">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#1E88F5]">
                ASSISTED PUBLIC DOCUMENTATION & CSC BROKERAGE PORTAL
              </div>
              <span className="font-serif text-xl font-bold tracking-tight text-[#1A1C1E]">
                PrajaDoot Civic Desk
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1.5 bg-[#1E88F5]/10 text-[#1E88F5] border border-[#1E88F5]/30 text-xs font-medium rounded-full">
              {roleBadgeLabel}
            </span>

            {currentUser ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs inline-flex items-center gap-1.5"
                >
                  <UserCheck className="w-3.5 h-3.5 text-[#1E88F5]" />
                  <span className="font-medium">{currentUser.name}</span>
                  <span className="font-mono text-[10px] text-slate-500">({currentUser.role})</span>
                </button>
                <button
                  onClick={logoutUser}
                  title="Sign Out"
                  className="p-1.5 bg-white border border-slate-200 hover:border-red-400 rounded-full"
                >
                  <LogOut className="w-3.5 h-3.5 text-slate-600" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="px-4 py-2 bg-[#1E88F5] hover:bg-[#1976D2] text-white text-xs font-medium rounded-full shadow-sm"
              >
                Sign In / Register
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {userRole === 'CITIZEN' && <CitizenPortal />}
        {userRole === 'AGENT' && <AgentConsole />}
        {userRole === 'ADMIN' && <AdminGovernance />}
      </main>

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onAuthenticated={() => setShowAuthModal(false)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <CivicStoreProvider>
      <PortalShell />
    </CivicStoreProvider>
  );
}