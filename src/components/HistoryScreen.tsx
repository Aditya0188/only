import React, { useState, useEffect } from 'react';
import { History, Trash2, CheckCircle2, XCircle, AlertTriangle, ArrowLeft, Gem, Wifi, WifiOff } from 'lucide-react';
import { historyService } from '../services/historyService';
import { VerificationHistoryItem } from '../types/verifier';

interface HistoryScreenProps {
  onBack: () => void;
  onSelectHistoryItem: (item: VerificationHistoryItem) => void;
}

export const HistoryScreen: React.FC<HistoryScreenProps> = ({
  onBack,
  onSelectHistoryItem
}) => {
  const [items, setItems] = useState<VerificationHistoryItem[]>([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    setItems(historyService.getHistory());
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear all verification history?')) {
      historyService.clearHistory();
      setItems([]);
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-4 pb-8 animate-in fade-in">
      
      <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
        <div className="flex items-center space-x-2">
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-[8px] bg-white border border-[#E5E7EB] flex items-center justify-center text-[#1F2937]"
          >
            <ArrowLeft size={16} />
          </button>
          <h2 className="text-xl font-bold font-display text-[#1F2937]">Verification History</h2>
        </div>

        {items.length > 0 && (
          <button
            onClick={handleClear}
            className="text-xs font-semibold text-red-600 hover:text-red-700 flex items-center space-x-1"
          >
            <Trash2 size={13} />
            <span>Clear</span>
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="premium-card text-center py-12 space-y-2">
          <History size={32} className="text-[#64748B] mx-auto opacity-50" />
          <div className="text-base font-semibold font-display text-[#1F2937]">No History Yet</div>
          <p className="text-xs text-[#64748B] font-sans max-w-xs mx-auto">
            Scanned QR credentials and verified records will appear here for audit purposes.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {items.map(item => {
            const isValid = item.status === 'VALID';
            const isRevoked = item.status === 'REVOKED';

            return (
              <div
                key={item.id}
                onClick={() => onSelectHistoryItem(item)}
                className="premium-card p-4 space-y-2 cursor-pointer hover:border-[#7895B2] transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {isValid ? (
                      <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                    ) : isRevoked ? (
                      <XCircle size={18} className="text-red-600 shrink-0" />
                    ) : (
                      <AlertTriangle size={18} className="text-amber-600 shrink-0" />
                    )}
                    <span className="font-bold text-sm font-display text-[#1F2937] truncate max-w-[200px]">
                      {item.degree}
                    </span>
                  </div>

                  <span className={`text-[10px] font-sans font-bold px-2 py-0.5 rounded-full border ${
                    isValid
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-red-50 text-red-800 border-red-200'
                  }`}>
                    {item.status}
                  </span>
                </div>

                <div className="text-xs text-[#64748B] font-sans truncate">
                  {item.universityName} {item.studentName ? `• ${item.studentName}` : ''}
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#64748B] pt-1 border-t border-[#E5E7EB]">
                  <div className="flex items-center space-x-1">
                    {item.mode === 'ONLINE' ? (
                      <span className="inline-flex items-center space-x-1 text-[#7895B2] font-semibold">
                        <Wifi size={11} />
                        <span>ONLINE</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1 text-amber-700 font-semibold">
                        <WifiOff size={11} />
                        <span>OFFLINE</span>
                      </span>
                    )}
                    {item.sbtTokenId && (
                      <span className="inline-flex items-center space-x-0.5 ml-2 font-mono">
                        <Gem size={10} className="text-[#7895B2]" />
                        <span>{item.sbtTokenId}</span>
                      </span>
                    )}
                  </div>

                  <span>{item.timestamp}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
