export interface CollectionFileData {
  name: string;
  description: string;
  social_links: string[];
  imageUrl: string;
  backgroundUrl: string;
}

export interface CollectionDataCache {
  owner: string;
  address: string;
  mint_limit: number;
  price: number;
  next_item_index?: number;
  naex_item_address?: string;
  data_url: string;
  item_data_url?: string;
}

export interface OwnerData {
  collections: {
    address: string;
    next_item_index: number;
    data_url: string;
    item_data_url: string;
    mint_limit: number;
    price: number;
  }[],
  items: {
    address: string; 
    minter: string;
    data_url: string;
    collection: string;
    index_in_collection: string;
  }[]
}

export interface ItemFileData {
  name?: string;
  description?: string;
  marketplace?: string;
  image: string;
}

export interface CollectionMintEntry {
  collection: CollectionFileData;
  item: ItemFileData;
  collectionAddress?: string;
}

export interface CollectionDataUrls {
  collectionFileUrl: string;
  itemFileUrl: string;
}

export interface CollectionStandardData {
  name: string;
  description: string;
  image: string;
  cover_image: string;
  social_links: string[];
}

export interface CollectionTotalData {
  standardData: CollectionStandardData;
  nextItemIndex: number;
  nextItemAddress: string;
}

export interface CollectionMasterStandardData {
  mint_limit: number;
  price: number;
  index_in_collection: number;
  master: string;
}

export interface MasterStandardData {
  master: string;
  collection_creation_price: number;
  next_collection_index: number;
}
