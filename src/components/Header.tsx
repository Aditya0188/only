import React from 'react';
import { ShieldCheck, Wifi, WifiOff, ArrowLeft } from 'lucide-react';

interface HeaderProps {
  isOnline: boolean;
  onToggleOnline?: () => void;
  title?: string;
  onBack?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isOnline, onToggleOnline, title, onBack }) => {
  return (
    <header className="bg-white border-b border-[#E5E7EB] sticky top-0 z-30 px-4 py-3 shadow-sm">
      <div className="max-w-md mx-auto flex items-center justify-between">
        
        <div className="flex items-center space-x-2.5">
          {onBack ? (
            <button
              onClick={onBack}
              className="w-9 h-9 rounded-[8px] bg-[#FAFAF9] hover:bg-[#EEF2F6] border border-[#E5E7EB] flex items-center justify-center text-[#1F2937] transition-colors"
            >
              <ArrowLeft size={18} strokeWidth={2} />
            </button>
          ) : (
            <div className="w-9 h-9 rounded-[8px] bg-[#EEF2F6] text-[#7895B2] flex items-center justify-center">
              <ShieldCheck size={20} strokeWidth={2} />
            </div>
          )}

          <div>
            <div className="text-base font-bold font-display text-[#1F2937] leading-tight">
              {title || 'EduTrust Verifier'}
            </div>
            <div className="text-[10px] text-[#64748B] font-sans">
              Academic Credential Verification
            </div>
          </div>
        </div>

        {/* Network Status Toggle / Indicator */}
        <button
          onClick={onToggleOnline}
          title="Tap to toggle simulated network state"
          className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-sans font-semibold border transition-all ${
            isOnline
              ? 'bg-[#EEF2F6] text-[#1F2937] border-[#7895B2]/40'
              : 'bg-amber-50 text-amber-900 border-amber-200'
          }`}
        >
          {isOnline ? (
            <>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <Wifi size={13} className="text-[#7895B2]" />
              <span>Online</span>
            </>
          ) : (
            <>
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <WifiOff size={13} className="text-amber-600" />
              <span>Offline</span>
            </>
          )}
        </button>

      </div>
    </header>
  );
};
