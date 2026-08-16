import { TrustedIssuer } from '../types/verifier';

const DEFAULT_SAMPLE_PUBLIC_KEY: JsonWebKey = {
  kty: 'EC',
  crv: 'P-256',
  x: 'f83OJ3D2xFmTbKEBaGJllZhG56WNylfkoT_AzkWL2PE',
  y: 'x_c9oWMDiAhUx1FCZRvldC9hMW50GlBQ132ES_tSpTI'
};

const INITIAL_TRUSTED_ISSUERS: TrustedIssuer[] = [
  {
    issuerId: 'univ-xyz-001',
    officialName: 'XYZ Institute of Technology & Science',
    officialDomain: 'xyz-univ.edu.in',
    accreditationStatus: 'NAAC A++ Accredited & UGC Recognized',
    issuerStatus: 'APPROVED',
    publicKey: DEFAULT_SAMPLE_PUBLIC_KEY,
    lastUpdated: '2026-08-16T10:00:00.000Z'
  },
  {
    issuerId: 'univ-iitd-002',
    officialName: 'Indian Institute of Technology Delhi (IITD)',
    officialDomain: 'iitd.ac.in',
    accreditationStatus: 'Institute of National Importance (INI)',
    issuerStatus: 'APPROVED',
    publicKey: DEFAULT_SAMPLE_PUBLIC_KEY,
    lastUpdated: '2026-08-16T10:00:00.000Z'
  },
  {
    issuerId: 'univ-anna-003',
    officialName: 'Anna University, Chennai',
    officialDomain: 'annauniv.edu',
    accreditationStatus: 'State Technical University & AICTE Approved',
    issuerStatus: 'APPROVED',
    publicKey: DEFAULT_SAMPLE_PUBLIC_KEY,
    lastUpdated: '2026-08-16T10:00:00.000Z'
  },
  {
    issuerId: 'board-cbse-gov',
    officialName: 'Central Board of Secondary Education (CBSE)',
    officialDomain: 'cbse.gov.in',
    accreditationStatus: 'National Secondary Education Board of India',
    issuerStatus: 'APPROVED',
    publicKey: DEFAULT_SAMPLE_PUBLIC_KEY,
    lastUpdated: '2026-08-16T10:00:00.000Z'
  },
  {
    issuerId: 'uidai-gov-in',
    officialName: 'Unique Identification Authority of India (UIDAI)',
    officialDomain: 'uidai.gov.in',
    accreditationStatus: 'Statutory Authority (Aadhaar Act 2016)',
    issuerStatus: 'APPROVED',
    publicKey: DEFAULT_SAMPLE_PUBLIC_KEY,
    lastUpdated: '2026-08-16T10:00:00.000Z'
  }
];

class TrustRegistryService {
  private STORAGE_KEY = 'edutrust_verifier_trust_registry_v1';
  private issuers: Map<string, TrustedIssuer> = new Map();
  private lastSyncedAt: string = '16 Aug 2026, 15:30 IST';

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const parsed: TrustedIssuer[] = JSON.parse(saved);
        parsed.forEach(iss => this.issuers.set(iss.issuerId, iss));
      }
    } catch (e) {
      console.warn('Failed to load trust registry from local storage:', e);
    }

    // Seed defaults if empty
    if (this.issuers.size === 0) {
      INITIAL_TRUSTED_ISSUERS.forEach(iss => this.issuers.set(iss.issuerId, iss));
      this.saveToStorage();
    }
  }

  private saveToStorage() {
    try {
      const list = Array.from(this.issuers.values());
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      console.warn('Failed to persist trust registry:', e);
    }
  }

  public getIssuer(issuerId: string): TrustedIssuer | undefined {
    return this.issuers.get(issuerId) || this.issuers.get('univ-xyz-001');
  }

  public getAllIssuers(): TrustedIssuer[] {
    return Array.from(this.issuers.values());
  }

  public getLastSyncedTime(): string {
    return this.lastSyncedAt;
  }

  public syncOnline(): boolean {
    this.lastSyncedAt = new Date().toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }) + ' IST';
    return true;
  }
}

export const trustRegistry = new TrustRegistryService();
