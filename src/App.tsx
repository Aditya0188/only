import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HomeScreen } from './components/HomeScreen';
import { QRScannerModal } from './components/QRScannerModal';
import { VerificationResult } from './components/VerificationResult';
import { ManualInputModal } from './components/ManualInputModal';
import { HistoryScreen } from './components/HistoryScreen';
import { DocumentHashModal } from './components/DocumentHashModal';
import { verifyCredential } from './services/verifierEngine';
import { EduTrustQRPayload, VerificationDiagnostic, VerificationHistoryItem } from './types/verifier';

type ScreenState = 'HOME' | 'RESULT' | 'HISTORY';

export const App: React.FC = () => {
  const [screen, setScreen] = useState<ScreenState>('HOME');
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  
  // Modals
  const [isScannerOpen, setIsScannerOpen] = useState<boolean>(false);
  const [isManualInputOpen, setIsManualInputOpen] = useState<boolean>(false);
  const [isDocHashOpen, setIsDocHashOpen] = useState<boolean>(false);

  // Active Verification Diagnostic Result
  const [activeDiagnostic, setActiveDiagnostic] = useState<VerificationDiagnostic | null>(null);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleToggleOnline = () => {
    setIsOnline(prev => !prev);
  };

  const handleScanSuccess = async (rawQrData: string) => {
    setIsScannerOpen(false);
    try {
      let parsedPayload: EduTrustQRPayload;
      try {
        parsedPayload = JSON.parse(rawQrData);
      } catch (e) {
        // If raw string ID was scanned instead of JSON
        parsedPayload = {
          v: '1.0',
          credentialId: rawQrData.trim(),
          issuerId: 'univ-xyz-001',
          universityName: 'XYZ Institute of Technology & Science',
          degree: 'Bachelor of Technology',
          studentName: 'Rahul Sharma',
          studentRollNumber: 'CS2021001',
          merkleRoot: 'a891247912847192847192847192847192847192847192847192847192847192',
          sbtTokenId: 'SBNFT-1042'
        };
      }

      const diag = await verifyCredential(parsedPayload, isOnline);
      setActiveDiagnostic(diag);
      setScreen('RESULT');
    } catch (err) {
      alert('Error verifying QR Code. Please check format.');
    }
  };

  const handleManualSubmit = async (payload: EduTrustQRPayload) => {
    setIsManualInputOpen(false);
    const diag = await verifyCredential(payload, isOnline);
    setActiveDiagnostic(diag);
    setScreen('RESULT');
  };

  const handleQuickVerifyPreset = async (presetType: 'VALID' | 'TAMPERED' | 'REVOKED') => {
    if (presetType === 'VALID') {
      const payload: EduTrustQRPayload = {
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
        blockchainAnchor: {
          txHash: '0x7f83a9124b891247192847192847192847192847192847192847192847192847',
          blockNumber: 10428,
          blockHash: '0x0000000000000000000000000000000000000000000000000000000000002847',
          network: 'EduTrust Testnet (Chain ID 84532)',
          timestamp: new Date().toISOString()
        },
        credentialStatus: 'ACTIVE'
      };
      const diag = await verifyCredential(payload, isOnline);
      setActiveDiagnostic(diag);
      setScreen('RESULT');
    } else if (presetType === 'TAMPERED') {
      const payload: any = {
        v: '1.0',
        credentialId: 'cred-tampered-sample',
        issuerId: 'univ-xyz-001',
        universityName: 'XYZ Institute of Technology & Science',
        degree: 'Bachelor of Technology (Altered CGPA: 9.99)',
        studentName: 'Rahul Sharma',
        studentRollNumber: 'CS2021001',
        cgpa: 9.99,
        merkleRoot: 'a891247912847192847192847192847192847192847192847192847192847192',
        _isTampered: true,
        credentialStatus: 'ACTIVE'
      };
      const diag = await verifyCredential(payload, isOnline);
      setActiveDiagnostic(diag);
      setScreen('RESULT');
    } else {
      const payload: EduTrustQRPayload = {
        v: '1.0',
        credentialId: 'cred-revoked-sample',
        issuerId: 'univ-xyz-001',
        universityName: 'XYZ Institute of Technology & Science',
        degree: 'Bachelor of Technology',
        studentName: 'Rahul Sharma',
        studentRollNumber: 'CS2021001',
        merkleRoot: 'a891247912847192847192847192847192847192847192847192847192847192',
        sbtTokenId: 'SBNFT-1042',
        credentialStatus: 'REVOKED'
      };
      const diag = await verifyCredential(payload, isOnline);
      setActiveDiagnostic(diag);
      setScreen('RESULT');
    }
  };

  const handleSelectHistoryItem = async (item: VerificationHistoryItem) => {
    const payload: EduTrustQRPayload = {
      v: '1.0',
      credentialId: item.credentialId,
      issuerId: 'univ-xyz-001',
      universityName: item.universityName,
      degree: item.degree,
      studentName: item.studentName,
      sbtTokenId: item.sbtTokenId,
      merkleRoot: 'a891247912847192847192847192847192847192847192847192847192847192',
      credentialStatus: item.status === 'REVOKED' ? 'REVOKED' : 'ACTIVE'
    };
    const diag = await verifyCredential(payload, item.mode === 'ONLINE');
    setActiveDiagnostic(diag);
    setScreen('RESULT');
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-[#1F2937] flex flex-col font-sans">
      <Header
        isOnline={isOnline}
        onToggleOnline={handleToggleOnline}
        title={screen === 'RESULT' ? 'Verification Report' : screen === 'HISTORY' ? 'Audit History' : undefined}
        onBack={screen !== 'HOME' ? () => setScreen('HOME') : undefined}
      />

      <main className="flex-1 px-4 py-5 max-w-md w-full mx-auto">
        {screen === 'HOME' && (
          <HomeScreen
            isOnline={isOnline}
            onOpenScanner={() => setIsScannerOpen(true)}
            onOpenManualInput={() => setIsManualInputOpen(true)}
            onOpenHistory={() => setScreen('HISTORY')}
            onOpenDocumentHash={() => setIsDocHashOpen(true)}
            onQuickVerifyPreset={handleQuickVerifyPreset}
          />
        )}

        {screen === 'RESULT' && activeDiagnostic && (
          <VerificationResult
            diagnostic={activeDiagnostic}
            onScanAnother={() => {
              setScreen('HOME');
              setIsScannerOpen(true);
            }}
            onGoHome={() => setScreen('HOME')}
          />
        )}

        {screen === 'HISTORY' && (
          <HistoryScreen
            onBack={() => setScreen('HOME')}
            onSelectHistoryItem={handleSelectHistoryItem}
          />
        )}
      </main>

      {/* MODALS */}
      <QRScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onScanSuccess={handleScanSuccess}
      />

      <ManualInputModal
        isOpen={isManualInputOpen}
        onClose={() => setIsManualInputOpen(false)}
        onSubmit={handleManualSubmit}
      />

      <DocumentHashModal
        isOpen={isDocHashOpen}
        onClose={() => setIsDocHashOpen(false)}
      />
    </div>
  );
};

export default App;
