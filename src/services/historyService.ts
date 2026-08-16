import { VerificationHistoryItem } from '../types/verifier';

class HistoryService {
  private STORAGE_KEY = 'edutrust_verifier_history_v1';
  private history: VerificationHistoryItem[] = [];

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        this.history = JSON.parse(saved);
      } else {
        // Seed default sample history
        this.history = [
          {
            id: 'hist-01',
            credentialId: 'cred-rahul-btech-2025',
            degree: 'B.Tech Computer Science',
            universityName: 'XYZ Institute of Technology & Science',
            studentName: 'Rahul Sharma',
            status: 'VALID',
            mode: 'ONLINE',
            timestamp: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
            sbtTokenId: 'SBNFT-1042'
          },
          {
            id: 'hist-02',
            credentialId: 'cred-priya-bca-2024',
            degree: 'BCA (Cloud Computing)',
            universityName: 'Anna University, Chennai',
            studentName: 'Priya Patel',
            status: 'VALID',
            mode: 'OFFLINE',
            timestamp: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
            sbtTokenId: 'SBNFT-1043'
          }
        ];
        this.saveToStorage();
      }
    } catch (e) {
      console.warn('Failed to load history:', e);
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.history));
    } catch (e) {
      console.warn('Failed to save history:', e);
    }
  }

  public getHistory(): VerificationHistoryItem[] {
    return this.history;
  }

  public addEntry(item: Omit<VerificationHistoryItem, 'id'>): VerificationHistoryItem {
    const newEntry: VerificationHistoryItem = {
      ...item,
      id: `hist-${Date.now()}`
    };
    this.history.unshift(newEntry);
    if (this.history.length > 50) this.history.pop();
    this.saveToStorage();
    return newEntry;
  }

  public clearHistory(): void {
    this.history = [];
    this.saveToStorage();
  }
}

export const historyService = new HistoryService();
