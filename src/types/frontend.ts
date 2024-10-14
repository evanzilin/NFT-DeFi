export type UrlItem = {
    img?: string;
    title: string;
    url: string;
    description?: string;
}

export interface NftInfo {
    address: string;
    collection: string
}

export interface LocalUserData {
      collections: string[];
      nfts: NftInfo[];
      wallets: string[];
}