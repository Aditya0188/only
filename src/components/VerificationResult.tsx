import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Award,
  Gem,
  Building2,
  Key,
  FileCheck,
  GitMerge,
  Blocks,
  Wifi,
  WifiOff,
  QrCode,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  ShieldCheck
} from 'lucide-react';
import { VerificationDiagnostic } from '../types/verifier';

interface VerificationResultProps {
  diagnostic: VerificationDiagnostic;
  onScanAnother: () => void;
  onGoHome: () => void;
}

export const VerificationResult: React.FC<VerificationResultProps> = ({
  diagnostic,
  onScanAnother,
  onGoHome
}) => {
  const [showFullLogs, setShowFullLogs] = useState<boolean>(false);

  const isValid = diagnostic.overallStatus === 'VALID';
  const isRevoked = diagnostic.overallStatus === 'REVOKED';
  const isTampered = diagnostic.overallStatus === 'TAMPERED';
  const isInvalid = !isValid;

  const info = diagnostic.credentialInfo;
  const checks = diagnostic.checks;
  const isOnline = diagnostic.mode === 'ONLINE';

  return (
    <div className="max-w-md mx-auto space-y-5 pb-10 animate-in fade-in">
      
      {/* Top Banner Status Card */}
      <div className={`p-6 rounded-[16px] border text-center space-y-3 ${
        isValid
          ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
          : isRevoked
          ? 'bg-red-50/70 border-red-200 text-red-900'
          : isTampered
          ? 'bg-amber-50/70 border-amber-200 text-amber-900'
          : 'bg-red-50/70 border-red-200 text-red-900'
      }`}>
        <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center shadow-sm bg-white">
          {isValid ? (
            <CheckCircle2 size={36} className="text-emerald-600" />
          ) : isRevoked ? (
            <XCircle size={36} className="text-red-600" />
          ) : (
            <AlertTriangle size={36} className="text-amber-600" />
          )}
        </div>

        <div className="space-y-1">
          <div className="text-xs font-sans font-bold uppercase tracking-wider">
            {isOnline ? 'ONLINE VERIFIED' : 'OFFLINE VERIFIED'}
          </div>

          <h2 className="text-2xl font-bold font-display">
            {isValid
              ? '✓ VERIFIED CREDENTIAL'
              : isRevoked
              ? '✕ CREDENTIAL REVOKED'
              : isTampered
              ? '✕ DOCUMENT TAMPERED'
              : '✕ INVALID CREDENTIAL'}
          </h2>

          <p className="text-xs font-sans opacity-85 max-w-xs mx-auto">
            {isValid
              ? isOnline
                ? 'Anchored on blockchain ledger & confirmed on-chain'
                : 'Verified using local cryptographic proof (Zero internet required)'
              : diagnostic.failureReason || 'One or more cryptographic validation checks failed.'}
          </p>
        </div>
      </div>

      {/* Failure Reason Alert Box (If Invalid) */}
      {isInvalid && diagnostic.failureReason && (
        <div className="p-4 rounded-[12px] bg-red-50 border border-red-200 text-xs font-sans text-red-800 space-y-1">
          <div className="font-bold flex items-center space-x-1.5">
            <XCircle size={14} className="text-red-600" />
            <span>Security Failure Reason:</span>
          </div>
          <div className="pl-5 leading-relaxed">{diagnostic.failureReason}</div>
        </div>
      )}

      {/* Credential Overview Card */}
      <div className="premium-card space-y-4">
        <div className="flex items-center space-x-2.5 border-b border-[#E5E7EB] pb-3">
          <div className="icon-box">
            <Award size={20} strokeWidth={1.8} />
          </div>
          <div>
            <h3 className="text-base font-bold font-display text-[#1F2937] leading-tight">
              {info.degree}
            </h3>
            <div className="text-xs text-[#64748B] font-sans">
              {info.universityName}
            </div>
          </div>
        </div>

        <div className="space-y-2 text-xs font-sans text-[#1F2937]">
          {info.studentName && (
            <div className="flex justify-between">
              <span className="text-[#64748B]">Student Name:</span>
              <span className="font-semibold">{info.studentName}</span>
            </div>
          )}

          {info.studentRollNumber && (
            <div className="flex justify-between">
              <span className="text-[#64748B]">Roll Number:</span>
              <span className="font-semibold font-mono">{info.studentRollNumber}</span>
            </div>
          )}

          <div className="flex justify-between">
            <span className="text-[#64748B]">Credential ID:</span>
            <span className="font-mono text-[11px] font-semibold">{info.credentialId}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-[#64748B]">Soulbound NFT:</span>
            <span className="inline-flex items-center space-x-1 font-semibold text-[#7895B2]">
              <Gem size={12} />
              <span>{info.sbtTokenId || 'Token #1042'}</span>
            </span>
          </div>

          {info.cgpa && (
            <div className="flex justify-between">
              <span className="text-[#64748B]">CGPA Score:</span>
              <span className="font-bold">{info.cgpa} / 10.0</span>
            </div>
          )}
        </div>
      </div>

      {/* 6-Step Verification Diagnostic Breakdown */}
      <div className="premium-card space-y-3">
        <div className="text-xs font-sans font-semibold text-[#64748B] uppercase tracking-wider">
          Security Check Breakdown:
        </div>

        <div className="space-y-2 text-xs font-sans">
          
          {/* 1. Issuer Registry */}
          <CheckItem
            icon={<Building2 size={16} className="text-[#7895B2]" />}
            label="Issuer Trust Registry"
            passed={checks.issuerRegistry.passed}
            detail={checks.issuerRegistry.details}
          />

          {/* 2. Digital Signatures */}
          <CheckItem
            icon={<Key size={16} className="text-[#7895B2]" />}
            label="ECDSA Digital Signature"
            passed={checks.digitalSignature.passed}
            detail={checks.digitalSignature.details}
          />

          {/* 3. Document Integrity */}
          <CheckItem
            icon={<FileCheck size={16} className="text-[#7895B2]" />}
            label="Document Hash Integrity (SHA-256)"
            passed={checks.documentIntegrity.passed}
            detail={checks.documentIntegrity.details}
          />

          {/* 4. Merkle Proof */}
          <CheckItem
            icon={<GitMerge size={16} className="text-[#7895B2]" />}
            label="Merkle Inclusion Proof"
            passed={checks.merkleProof.passed}
            detail={checks.merkleProof.details}
          />

          {/* 5. Blockchain or Offline Mode */}
          <CheckItem
            icon={isOnline ? <Blocks size={16} className="text-[#7895B2]" /> : <ShieldCheck size={16} className="text-[#7895B2]" />}
            label={isOnline ? 'Blockchain Ledger Anchor' : 'Offline Cryptographic Proof'}
            passed={checks.blockchainAnchor.passed}
            detail={checks.blockchainAnchor.details}
          />

          {/* 6. Revocation Status */}
          <CheckItem
            icon={<AlertTriangle size={16} className={checks.revocationStatus.isRevoked ? 'text-red-500' : 'text-emerald-500'} />}
            label="Revocation Status"
            passed={!checks.revocationStatus.isRevoked}
            detail={checks.revocationStatus.details}
          />

        </div>
      </div>

      {/* Accordion: Full Diagnostic Logs */}
      <div className="border border-[#E5E7EB] rounded-[14px] bg-white overflow-hidden">
        <button
          onClick={() => setShowFullLogs(prev => !prev)}
          className="w-full p-3.5 flex items-center justify-between text-xs font-sans font-semibold text-[#64748B] hover:text-[#1F2937]"
        >
          <span>View Detailed Verification Logs ({diagnostic.messages.length})</span>
          {showFullLogs ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {showFullLogs && (
          <div className="p-3.5 pt-0 space-y-1.5 text-[11px] font-mono text-[#1F2937] border-t border-[#E5E7EB]">
            {diagnostic.messages.map((m, i) => (
              <div key={i} className="p-2 rounded bg-[#FAFAF9] border border-[#E5E7EB]">
                {m}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Actions */}
      <div className="space-y-2 pt-2">
        <button
          onClick={onScanAnother}
          className="btn-primary w-full h-[48px]"
        >
          <QrCode size={18} />
          <span>Scan Another Credential QR</span>
        </button>

        <button
          onClick={onGoHome}
          className="btn-secondary w-full h-[44px]"
        >
          <ArrowLeft size={16} />
          <span>Back to Home Screen</span>
        </button>
      </div>

    </div>
  );
};

interface CheckItemProps {
  icon: React.ReactNode;
  label: string;
  passed: boolean;
  detail: string;
}

const CheckItem: React.FC<CheckItemProps> = ({ icon, label, passed, detail }) => {
  return (
    <div className="p-3 rounded-[10px] bg-[#FAFAF9] border border-[#E5E7EB] flex items-center justify-between">
      <div className="flex items-center space-x-2.5">
        {icon}
        <div>
          <div className="font-semibold text-[#1F2937]">{label}</div>
          <div className="text-[10px] text-[#64748B]">{detail}</div>
        </div>
      </div>

      <div>
        {passed ? (
          <span className="inline-flex items-center space-x-1 text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-[6px] text-[11px] border border-emerald-200">
            <CheckCircle2 size={12} />
            <span>PASS</span>
          </span>
        ) : (
          <span className="inline-flex items-center space-x-1 text-red-700 font-bold bg-red-50 px-2 py-0.5 rounded-[6px] text-[11px] border border-red-200">
            <XCircle size={12} />
            <span>FAIL</span>
          </span>
        )}
      </div>
    </div>
  );
};
