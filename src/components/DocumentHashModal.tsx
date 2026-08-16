import React, { useState } from 'react';
import { FileCheck2, X, Upload, CheckCircle2, XCircle, FileText, ArrowRight } from 'lucide-react';
import { sha256Hex } from '../services/cryptoService';

interface DocumentHashModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DocumentHashModal: React.FC<DocumentHashModalProps> = ({
  isOpen,
  onClose
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [expectedHash, setExpectedHash] = useState<string>('a891247912847192847192847192847192847192847192847192847192847192');
  const [computedHash, setComputedHash] = useState<string>('');
  const [result, setResult] = useState<'MATCH' | 'MISMATCH' | null>(null);
  const [computing, setComputing] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    setComputing(true);
    setResult(null);

    const arrayBuffer = await file.arrayBuffer();
    const hash = await sha256Hex(arrayBuffer);
    setComputedHash(hash);
    setComputing(false);

    if (hash.toLowerCase() === expectedHash.trim().toLowerCase()) {
      setResult('MATCH');
    } else {
      setResult('MISMATCH');
    }
  };

  const handleSimulateMatch = () => {
    setComputedHash(expectedHash);
    setResult('MATCH');
  };

  const handleSimulateMismatch = () => {
    setComputedHash('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
    setResult('MISMATCH');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F2937]/40 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white border border-[#E5E7EB] rounded-[18px] max-w-md w-full p-6 space-y-5 shadow-2xl">
        
        <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
          <div className="flex items-center space-x-2">
            <div className="icon-box">
              <FileCheck2 size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold font-display text-[#1F2937]">Verify Document Integrity</h3>
              <div className="text-[11px] text-[#64748B]">SHA-256 PDF / Certificate Hash Check</div>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full hover:bg-[#EEF2F6] text-[#64748B] flex items-center justify-center">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-sans font-semibold text-[#1F2937]">Expected Credential Hash (from QR / Blockchain)</label>
            <input
              type="text"
              value={expectedHash}
              onChange={(e) => setExpectedHash(e.target.value)}
              className="w-full bg-[#FAFAF9] border border-[#E5E7EB] rounded-[10px] px-3 py-2 text-xs font-mono text-[#1F2937] mt-1"
            />
          </div>

          {/* File Upload Box */}
          <div className="border-2 border-dashed border-[#E5E7EB] rounded-[14px] p-5 text-center space-y-2 hover:border-[#7895B2] transition-colors cursor-pointer relative bg-[#FAFAF9]">
            <Upload size={24} className="text-[#7895B2] mx-auto" />
            <div className="text-xs font-semibold text-[#1F2937]">
              {selectedFile ? selectedFile.name : 'Select or drop Degree PDF / Certificate'}
            </div>
            <p className="text-[10px] text-[#64748B]">Computes byte-level SHA-256 hash locally in browser</p>
            <input
              type="file"
              accept=".pdf,image/*"
              onChange={handleFileChange}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </div>

          {computing && (
            <div className="text-center text-xs text-[#64748B] animate-pulse">
              Computing SHA-256 digest over document bytes...
            </div>
          )}

          {/* Result Output */}
          {result && (
            <div className={`p-4 rounded-[12px] border text-center space-y-2 animate-in fade-in ${
              result === 'MATCH'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-red-50 border-red-200 text-red-900'
            }`}>
              <div className="flex items-center justify-center space-x-1.5 font-bold text-sm">
                {result === 'MATCH' ? (
                  <>
                    <CheckCircle2 size={18} className="text-emerald-600" />
                    <span>✓ DOCUMENT INTEGRITY VERIFIED</span>
                  </>
                ) : (
                  <>
                    <XCircle size={18} className="text-red-600" />
                    <span>✕ DOCUMENT TAMPERED / ALTERED</span>
                  </>
                )}
              </div>

              <div className="text-[11px] font-mono text-[#64748B] break-all">
                Computed: {computedHash.substring(0, 24)}...
              </div>
            </div>
          )}

          {/* Quick Simulation Buttons */}
          <div className="pt-2 border-t border-[#E5E7EB] flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#64748B]">Simulate Test:</span>
            <div className="flex space-x-2">
              <button
                type="button"
                onClick={handleSimulateMatch}
                className="text-xs font-semibold text-emerald-700 hover:underline"
              >
                Simulate Match
              </button>
              <span className="text-[#E5E7EB]">|</span>
              <button
                type="button"
                onClick={handleSimulateMismatch}
                className="text-xs font-semibold text-red-700 hover:underline"
              >
                Simulate Tamper
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
