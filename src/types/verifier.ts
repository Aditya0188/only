/**
 * Standard EduTrust Academic Credential QR Code Format
 */
export interface EduTrustQRPayload {
  v: string; // e.g. "1.0" or "2.0"
  credentialId: string;
  tokenId?: string;
  issuerId: string;
  universityName?: string;
  studentName?: string;
  studentRollNumber?: string;
  degree?: string;
  programme?: string;
  branch?: string;
  graduationYear?: number;
  cgpa?: number;
  documentHash?: string;
  merkleRoot: string;
  merkleProof?: string[];
  signature?: string;
  signatures?: Array<{
    authorityId: string;
    authorityRole: string;
    authorityName: string;
    signature: string;
    signedAt: string;
  }>;
  sbtTokenId?: string;
  sbtContractAddress?: string;
  blockchainAnchor?: {
    txHash: string;
    blockNumber: number;
    blockHash: string;
    network: string;
    timestamp: string;
  };
  credentialStatus?: 'ACTIVE' | 'REVOKED';
  category?: 'DEGREE' | 'GOVERNMENT_ID' | 'INSTITUTIONAL_CERT' | 'PROFESSIONAL';
}

/**
 * Cached Trusted Issuer Metadata for Offline Verification
 */
export interface TrustedIssuer {
  issuerId: string;
  officialName: string;
  officialDomain: string;
  accreditationStatus: string;
  issuerStatus: 'APPROVED' | 'PENDING' | 'REVOKED';
  publicKey: JsonWebKey;
  lastUpdated: string;
}

/**
 * Diagnostic Verification Report
 */
export interface VerificationDiagnostic {
  overallStatus: 'VALID' | 'INVALID' | 'REVOKED' | 'TAMPERED';
  mode: 'ONLINE' | 'OFFLINE';
  timestamp: string;
  credentialInfo: {
    credentialId: string;
    universityName: string;
    degree: string;
    studentName?: string;
    studentRollNumber?: string;
    graduationYear?: number;
    cgpa?: number;
    sbtTokenId?: string;
    credentialStatus?: string;
  };
  checks: {
    issuerRegistry: {
      passed: boolean;
      name: string;
      accreditation: string;
      details: string;
    };
    digitalSignature: {
      passed: boolean;
      algorithm: string;
      validCount: number;
      details: string;
    };
    documentIntegrity: {
      passed: boolean;
      computedHash: string;
      expectedHash: string;
      details: string;
    };
    merkleProof: {
      passed: boolean;
      root: string;
      details: string;
    };
    soulboundNft: {
      passed: boolean;
      tokenId: string;
      isSoulbound: boolean;
      details: string;
    };
    blockchainAnchor: {
      passed: boolean;
      blockNumber?: number;
      txHash?: string;
      network?: string;
      details: string;
    };
    revocationStatus: {
      isRevoked: boolean;
      reason?: string;
      details: string;
    };
  };
  failureReason?: string;
  messages: string[];
}

/**
 * Verification Audit Log Item for Local Storage
 */
export interface VerificationHistoryItem {
  id: string;
  credentialId: string;
  degree: string;
  universityName: string;
  studentName?: string;
  status: 'VALID' | 'INVALID' | 'REVOKED' | 'TAMPERED';
  mode: 'ONLINE' | 'OFFLINE';
  timestamp: string;
  sbtTokenId?: string;
  failureReason?: string;
}
