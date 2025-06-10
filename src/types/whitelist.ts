export interface WhitelistEntry {
    id: number;
    address: string;
    eligible: boolean;
    listed: boolean;
    selected?: boolean;
  }