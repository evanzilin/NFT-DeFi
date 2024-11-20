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

export interface NFT {
    id: string;              
    name: string;            
    description: string;  
    collectionName: string;   
    image: string;               
    owner: string;            
    contractAddress: string;
    metaData: {
        key: string;
        value: string;
    }[];
}