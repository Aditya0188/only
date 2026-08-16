import React, { useState } from 'react';
import { Search, X, Award, AlertTriangle, ShieldAlert, ArrowRight } from 'lucide-react';
import { EduTrustQRPayload } from '../types/verifier';

interface ManualInputModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: EduTrustQRPayload) => void;
}

export const ManualInputModal: React.FC<ManualInputModalProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [credentialId, setCredentialId] = useState<string>('cred-rahul-btech-2025');
  const [rawJson, setRawJson] = useState<string>('');
  const [useJsonMode, setUseJsonMode] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (useJsonMode) {
      try {
        const parsed = JSON.parse(rawJson);
        onSubmit(parsed);
      } catch (err) {
        setError('Invalid JSON format. Please ensure valid JSON syntax.');
      }
      return;
    }

    if (!credentialId.trim()) {
      setError('Please enter a valid Credential ID.');
      return;
    }

    // Synthesize payload for standard credential ID
    const payload: EduTrustQRPayload = {
      v: '1.0',
      credentialId: credentialId.trim(),
      issuerId: 'univ-xyz-001',
      universityName: 'XYZ Institute of Technology & Science',
      degree: 'Bachelor of Technology',
      programme: 'B.Tech Computer Science',
      studentName: 'Rahul Sharma',
      studentRollNumber: 'CS2021001',
      graduationYear: 2025,
      cgpa: 9.32,
      merkleRoot: 'a891247912847192847192847192847192847192847192847192847192847192',
      sbtTokenId: 'SBNFT-1042',
      credentialStatus: 'ACTIVE'
    };

    onSubmit(payload);
  };

  const handlePresetSelect = (type: 'VALID' | 'TAMPERED' | 'REVOKED') => {
    if (type === 'VALID') {
      const validPayload: EduTrustQRPayload = {
        v: '1.0',
        credentialId: 'cred-rahul-btech-2025',
        issuerId: 'univ-xyz-001',
        universityName: 'XYZ Institute of Technology & Science',
        degree: 'Bachelor of Technology',
        programme: 'B.Tech Computer Science',
        studentName: 'Rahul Sharma',
        studentRollNumber: 'CS2021001',
        graduationYear: 2025,
        cgpa: 9.32,
        merkleRoot: 'a891247912847192847192847192847192847192847192847192847192847192',
        sbtTokenId: 'SBNFT-1042',
        credentialStatus: 'ACTIVE'
      };
      onSubmit(validPayload);
    } else if (type === 'TAMPERED') {
      const tamperedPayload: any = {
        v: '1.0',
        credentialId: 'cred-tampered-99',
        issuerId: 'univ-xyz-001',
        universityName: 'XYZ Institute of Technology & Science',
        degree: 'Bachelor of Technology (Tampered CGPA: 9.99)',
        studentName: 'Rahul Sharma',
        studentRollNumber: 'CS2021001',
        graduationYear: 2025,
        cgpa: 9.99,
        merkleRoot: 'a891247912847192847192847192847192847192847192847192847192847192',
        _isTampered: true,
        credentialStatus: 'ACTIVE'
      };
      onSubmit(tamperedPayload);
    } else {
      const revokedPayload: EduTrustQRPayload = {
        v: '1.0',
        credentialId: 'cred-revoked-01',
        issuerId: 'univ-xyz-001',
        universityName: 'XYZ Institute of Technology & Science',
        degree: 'Bachelor of Technology',
        studentName: 'Rahul Sharma',
        studentRollNumber: 'CS2021001',
        graduationYear: 2025,
        cgpa: 9.32,
        merkleRoot: 'a891247912847192847192847192847192847192847192847192847192847192',
        sbtTokenId: 'SBNFT-1042',
        credentialStatus: 'REVOKED'
      };
      onSubmit(revokedPayload);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F2937]/40 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white border border-[#E5E7EB] rounded-[18px] max-w-md w-full p-6 space-y-5 shadow-2xl">
        
        <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
          <div className="flex items-center space-x-2">
            <div className="icon-box">
              <Search size={20} />
            </div>
            <h3 className="text-lg font-bold font-display text-[#1F2937]">Manual Verification</h3>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full hover:bg-[#EEF2F6] text-[#64748B] flex items-center justify-center">
            <X size={18} />
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-[10px] bg-red-50 border border-red-200 text-xs font-sans text-red-800">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-sans font-semibold text-[#1F2937]">
              {useJsonMode ? 'Paste Credential JSON Payload' : 'Credential ID / Roll Number'}
            </label>
            <button
              type="button"
              onClick={() => setUseJsonMode(prev => !prev)}
              className="text-[11px] font-semibold text-[#7895B2] hover:underline"
            >
              {useJsonMode ? 'Switch to ID Mode' : 'Switch to JSON Mode'}
            </button>
          </div>

          {useJsonMode ? (
            <textarea
              rows={4}
              required
              value={rawJson}
              onChange={(e) => setRawJson(e.target.value)}
              placeholder='{"credentialId": "cred-...", "issuerId": "...", ...}'
              className="w-full bg-[#FAFAF9] border border-[#E5E7EB] rounded-[10px] p-3 text-xs font-mono text-[#1F2937] focus:outline-none focus:border-[#7895B2]"
            />
          ) : (
            <input
              type="text"
              required
              value={credentialId}
              onChange={(e) => setCredentialId(e.target.value)}
              placeholder="e.g. cred-rahul-btech-2025 or CS2021001"
              className="w-full bg-[#FAFAF9] border border-[#E5E7EB] rounded-[10px] px-3.5 py-2.5 text-xs text-[#1F2937] focus:outline-none focus:border-[#7895B2]"
            />
          )}

          <button type="submit" className="btn-primary w-full">
            <span>Verify Credential</span>
            <ArrowRight size={16} />
          </button>
        </form>

        {/* 1-Tap Presets */}
        <div className="pt-3 border-t border-[#E5E7EB] space-y-2">
          <div className="text-[11px] font-sans font-semibold text-[#64748B] uppercase tracking-wider">
            Quick Test Presets:
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs font-sans">
            <button
              type="button"
              onClick={() => handlePresetSelect('VALID')}
              className="p-2 rounded-[8px] bg-[#FAFAF9] hover:bg-[#EEF2F6] border border-[#E5E7EB] text-center"
            >
              <Award size={14} className="text-emerald-600 mx-auto" />
              <span className="font-semibold text-[#1F2937] text-[11px] block mt-0.5">Valid Degree</span>
            </button>

            <button
              type="button"
              onClick={() => handlePresetSelect('TAMPERED')}
              className="p-2 rounded-[8px] bg-[#FAFAF9] hover:bg-[#EEF2F6] border border-[#E5E7EB] text-center"
            >
              <AlertTriangle size={14} className="text-amber-600 mx-auto" />
              <span className="font-semibold text-[#1F2937] text-[11px] block mt-0.5">Tampered</span>
            </button>

            <button
              type="button"
              onClick={() => handlePresetSelect('REVOKED')}
              className="p-2 rounded-[8px] bg-[#FAFAF9] hover:bg-[#EEF2F6] border border-[#E5E7EB] text-center"
            >
              <ShieldAlert size={14} className="text-red-600 mx-auto" />
              <span className="font-semibold text-[#1F2937] text-[11px] block mt-0.5">Revoked</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
