/**
 * Local Offline Revocation Cache
 */
export interface RevokedCredentialEntry {
  credentialId: string;
  tokenId?: string;
  revokedAt: string;
  reason: string;
}

class RevocationCacheService {
  private STORAGE_KEY = 'edutrust_verifier_revocations_v1';
  private revokedMap: Map<string, RevokedCredentialEntry> = new Map();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const list: RevokedCredentialEntry[] = JSON.parse(saved);
        list.forEach(r => {
          this.revokedMap.set(r.credentialId, r);
          if (r.tokenId) this.revokedMap.set(r.tokenId, r);
        });
      }
    } catch (e) {
      console.warn('Failed to load revocation cache:', e);
    }
  }

  private saveToStorage() {
    try {
      const list = Array.from(this.revokedMap.values());
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      console.warn('Failed to save revocation cache:', e);
    }
  }

  public isRevoked(credentialIdOrTokenId: string): { isRevoked: boolean; reason?: string; revokedAt?: string } {
    const found = this.revokedMap.get(credentialIdOrTokenId);
    if (found) {
      return {
        isRevoked: true,
        reason: found.reason,
        revokedAt: found.revokedAt
      };
    }
    return { isRevoked: false };
  }

  public addRevocation(credentialId: string, reason: string, tokenId?: string) {
    const entry: RevokedCredentialEntry = {
      credentialId,
      tokenId,
      revokedAt: new Date().toISOString(),
      reason
    };
    this.revokedMap.set(credentialId, entry);
    if (tokenId) this.revokedMap.set(tokenId, entry);
    this.saveToStorage();
  }
}

export const revocationCache = new RevocationCacheService();
