import React from 'react';
import {
  QrCode,
  Search,
  History,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  Lock,
  Wifi,
  WifiOff,
  RefreshCw,
  Award
} from 'lucide-react';
import { trustRegistry } from '../services/trustRegistry';

interface HomeScreenProps {
  isOnline: boolean;
  onOpenScanner: () => void;
  onOpenManualInput: () => void;
  onOpenHistory: () => void;
  onOpenDocumentHash: () => void;
  onQuickVerifyPreset: (presetType: 'VALID' | 'TAMPERED' | 'REVOKED') => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  isOnline,
  onOpenScanner,
  onOpenManualInput,
  onOpenHistory,
  onOpenDocumentHash,
  onQuickVerifyPreset
}) => {
  const trustedCount = trustRegistry.getAllIssuers().length;
  const lastSync = trustRegistry.getLastSyncedTime();

  return (
    <div className="max-w-md mx-auto space-y-6 pb-8 animate-in fade-in">
      
      {/* Hero Welcome Card */}
      <div className="premium-card p-6 space-y-4 text-center">
        <div className="w-16 h-16 rounded-[16px] bg-[#EEF2F6] text-[#7895B2] flex items-center justify-center mx-auto shadow-sm">
          <ShieldCheck size={36} strokeWidth={1.8} />
        </div>

        <div className="space-y-1.5">
          <div className="inline-flex items-center space-x-1.5 bg-[#EEF2F6] text-[#1F2937] text-[11px] font-sans font-semibold px-2.5 py-0.5 rounded-full border border-[#E5E7EB]">
            <Sparkles size={12} className="text-[#7895B2]" />
            <span>EduTrust Mobile Verification Engine</span>
          </div>
          
          <h1 className="text-2xl sm:text-3xl font-bold font-display text-[#1F2937] tracking-tight">
            Academic Credential Verifier
          </h1>
          
          <p className="text-xs sm:text-sm text-[#64748B] font-sans leading-relaxed">
            Verify academic credentials instantly using cryptographic proof, Soulbound NFTs, and offline public keys.
          </p>
        </div>

        {/* PRIMARY ACTION: SCAN QR */}
        <div className="pt-2">
          <button
            onClick={onOpenScanner}
            className="btn-primary w-full h-[52px] text-base shadow-md hover:shadow-lg transition-all"
          >
            <QrCode size={22} strokeWidth={2} />
            <span>Scan Credential QR</span>
          </button>
        </div>
      </div>

      {/* SECONDARY ACTION BUTTONS */}
      <div className="space-y-2.5">
        <div className="text-[11px] font-sans font-semibold text-[#64748B] uppercase tracking-wider px-1">
          Verification Tools:
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          
          <button
            onClick={onOpenManualInput}
            className="btn-secondary h-[48px] justify-between px-4 w-full"
          >
            <div className="flex items-center space-x-2.5">
              <Search size={18} className="text-[#7895B2]" />
              <span className="font-semibold text-[#1F2937]">Enter Credential ID / JSON</span>
            </div>
            <span className="text-xs text-[#64748B]">Manual →</span>
          </button>

          <button
            onClick={onOpenDocumentHash}
            className="btn-secondary h-[48px] justify-between px-4 w-full"
          >
            <div className="flex items-center space-x-2.5">
              <FileCheck2 size={18} className="text-[#7895B2]" />
              <span className="font-semibold text-[#1F2937]">Verify Degree Document (PDF)</span>
            </div>
            <span className="text-xs text-[#64748B]">SHA-256 →</span>
          </button>

          <button
            onClick={onOpenHistory}
            className="btn-secondary h-[48px] justify-between px-4 w-full"
          >
            <div className="flex items-center space-x-2.5">
              <History size={18} className="text-[#7895B2]" />
              <span className="font-semibold text-[#1F2937]">Verification History</span>
            </div>
            <span className="text-xs text-[#64748B]">Audit Log →</span>
          </button>

        </div>
      </div>

      {/* QUICK DEMO PRESETS */}
      <div className="premium-card p-4 space-y-3">
        <div className="text-xs font-sans font-semibold text-[#64748B] uppercase tracking-wider">
          1-Tap Test Samples:
        </div>

        <div className="grid grid-cols-3 gap-2 text-xs font-sans">
          <button
            onClick={() => onQuickVerifyPreset('VALID')}
            className="p-2.5 rounded-[10px] bg-[#FAFAF9] hover:bg-[#EEF2F6] border border-[#E5E7EB] text-center space-y-1 transition-all"
          >
            <Award size={16} className="text-emerald-600 mx-auto" />
            <div className="font-semibold text-[#1F2937]">Valid Degree</div>
            <div className="text-[10px] text-[#64748B]">NFT #1042</div>
          </button>

          <button
            onClick={() => onQuickVerifyPreset('TAMPERED')}
            className="p-2.5 rounded-[10px] bg-[#FAFAF9] hover:bg-[#EEF2F6] border border-[#E5E7EB] text-center space-y-1 transition-all"
          >
            <Lock size={16} className="text-amber-600 mx-auto" />
            <div className="font-semibold text-[#1F2937]">Tampered</div>
            <div className="text-[10px] text-[#64748B]">Hash Mismatch</div>
          </button>

          <button
            onClick={() => onQuickVerifyPreset('REVOKED')}
            className="p-2.5 rounded-[10px] bg-[#FAFAF9] hover:bg-[#EEF2F6] border border-[#E5E7EB] text-center space-y-1 transition-all"
          >
            <RefreshCw size={16} className="text-red-600 mx-auto" />
            <div className="font-semibold text-[#1F2937]">Revoked</div>
            <div className="text-[10px] text-[#64748B]">Cancelled</div>
          </button>
        </div>
      </div>

      {/* TRUST REGISTRY & NETWORK STATUS FOOTER */}
      <div className="p-4 rounded-[14px] bg-white border border-[#E5E7EB] space-y-2 text-xs font-sans text-[#64748B]">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-[#1F2937] flex items-center space-x-1.5">
            <Lock size={14} className="text-[#7895B2]" />
            <span>Local Trust Registry</span>
          </span>
          <span className="text-[11px] font-semibold text-[#7895B2] bg-[#EEF2F6] px-2 py-0.5 rounded-full">
            {trustedCount} Universities Cached
          </span>
        </div>

        <div className="flex justify-between items-center text-[11px] pt-1 border-t border-[#E5E7EB]">
          <span>Trust Registry Synced:</span>
          <span className="font-medium text-[#1F2937]">{lastSync}</span>
        </div>

        <div className="flex items-center space-x-2 pt-1 text-[11px] text-[#1F2937]">
          {isOnline ? (
            <>
              <Wifi size={13} className="text-emerald-600 shrink-0" />
              <span>Full Blockchain & Soulbound NFT verification enabled.</span>
            </>
          ) : (
            <>
              <WifiOff size={13} className="text-amber-600 shrink-0" />
              <span>Air-gapped mode: Validating via pre-cached ECDSA keys.</span>
            </>
          )}
        </div>
      </div>

    </div>
  );
};
