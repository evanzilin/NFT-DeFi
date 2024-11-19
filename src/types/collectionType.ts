export interface CollectionType {
    image: string; 
    name: string; 
    value: number; 
    totalMintCount: number; 
    currentMintedCount: number
}

export interface NftType {
    image: string; 
    name: string; 
    id: string;
    ownerAddress: string;
    price: number;
}