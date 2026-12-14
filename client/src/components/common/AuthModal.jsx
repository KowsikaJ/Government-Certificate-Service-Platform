import React, { useState } from 'react';
import { useCivicStore } from '../../context/CivicStoreContext';
import { X, User, KeyRound, Check, AlertCircle } from 'lucide-react';

export default function AuthModal({ onClose, onAuthenticated }) {
  const { loginUser, registerUser } = useCivicStore();
  const [mode, setMode] = useState('LOGIN');
  const [role, setRole] = useState('CITIZEN');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [ward, setWard] = useState('Tirunelveli Ward 14');
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');

    if (mode === 'LOGIN') {
      const res = loginUser({ email, password, role });
      if (!res.ok) {
        setErrorMsg(res.error);
        return;
      }
      onAuthenticated(role);
      onClose();
    } else {
      const res = registerUser({ name: name || email, email, role, ward });
      if (res.pendingApproval) {
        setInfoMsg(res.message);
        return;
      }
      onAuthenticated('CITIZEN');
      onClose();
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        background:
          'radial-gradient(circle at 18% 72%, #1446C8 0%, transparent 48%), radial-gradient(circle at 82% 24%, #1A62E8 0%, transparent 52%), radial-gradient(circle at 75% 88%, #1549D1 0%, transparent 45%), linear-gradient(135deg, #6EA3E8 0%, #3E7BE3 48%, #7BB0F2 100%)',
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white rounded-[28px] shadow-[0_24px_60px_rgba(15,43,122,0.28)] max-w-[430px] w-full px-9 py-10"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-6 right-6 p-1.5 text-slate-400 hover:text-slate-600 rounded-full transition"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-5">
          <h2 className="text-[28px] font-semibold tracking-tight text-[#1E88F5]">
            {mode === 'LOGIN' ? 'Sign in' : 'Register'}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {mode === 'LOGIN' ? (
              <>
                Not registered?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('REGISTER');
                    setErrorMsg('');
                    setInfoMsg('');
                  }}
                  className="text-[#1E88F5] hover:underline font-medium"
                >
                  Click here to register.
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('LOGIN');
                    setErrorMsg('');
                    setInfoMsg('');
                  }}
                  className="text-[#1E88F5] hover:underline font-medium"
                >
                  Click here to sign in.
                </button>
              </>
            )}
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 px-4 py-2.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {infoMsg && (
          <div className="mb-4 px-4 py-2.5 rounded-2xl bg-blue-50 border border-blue-200 text-[#1E88F5] text-xs">
            {infoMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <select
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                setErrorMsg('');
              }}
              className="w-full bg-white border border-slate-300 focus:border-[#1E88F5] focus:outline-none rounded-full px-5 py-3 text-xs text-slate-600"
            >
              <option value="CITIZEN">Role: Citizen Applicant</option>
              <option value="AGENT">Role: Verified Service Agent (CSC / VLE)</option>
              {mode === 'LOGIN' && <option value="ADMIN">Role: District Governance Admin</option>}
            </select>
          </div>

          {mode === 'REGISTER' && (
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-5 top-1/2 -translate-y-1/2" />
              <input
                required
                placeholder="Full Legal Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white border border-slate-300 focus:border-[#1E88F5] focus:outline-none rounded-full pl-12 pr-5 py-3 text-xs text-slate-700 placeholder:text-slate-400"
              />
            </div>
          )}

          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-5 top-1/2 -translate-y-1/2" />
            <input
              required
              type="text"
              placeholder={
                role === 'ADMIN'
                  ? 'Admin ID (admin@prajadoot.gov.in)'
                  : role === 'AGENT'
                  ? 'Agent ID (agent@prajadoot.in)'
                  : 'Username or Email (e.g., kowsika)'
              }
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white border border-slate-300 focus:border-[#1E88F5] focus:outline-none rounded-full pl-12 pr-5 py-3 text-xs text-slate-700 placeholder:text-slate-400"
            />
          </div>

          {mode === 'REGISTER' && (
            <div>
              <input
                required
                placeholder={role === 'AGENT' ? 'CSC Center Name & District' : 'Taluk / Municipal Ward'}
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                className="w-full bg-white border border-slate-300 focus:border-[#1E88F5] focus:outline-none rounded-full px-5 py-3 text-xs text-slate-700 placeholder:text-slate-400"
              />
            </div>
          )}

          <div className="relative">
            <KeyRound className="w-4 h-4 text-slate-400 absolute left-5 top-1/2 -translate-y-1/2" />
            <input
              required
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white border border-slate-300 focus:border-[#1E88F5] focus:outline-none rounded-full pl-12 pr-5 py-3 text-xs text-slate-700 placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center justify-between px-2 pt-1 text-xs">
            <button
              type="button"
              onClick={() => setRememberMe(!rememberMe)}
              className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-600"
            >
              <span
                className={`w-4 h-4 rounded-full flex items-center justify-center border ${
                  rememberMe ? 'bg-slate-200 border-slate-300 text-slate-600' : 'border-slate-300'
                }`}
              >
                {rememberMe && <Check className="w-2.5 h-2.5" />}
              </span>
              <span>Remember Me</span>
            </button>

            <span className="text-[11px] text-slate-400">
              {role === 'ADMIN' && 'Pass: Admin@123'}
              {role === 'AGENT' && 'Pass: Agent@123'}
            </span>
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-3.5 bg-[#1E88F5] hover:bg-[#1976D2] text-white text-sm font-medium rounded-full shadow-[0_8px_20px_rgba(30,136,245,0.35)] transition"
          >
            {mode === 'LOGIN' ? 'Sign in' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}