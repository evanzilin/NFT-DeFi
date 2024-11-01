export type CollctionDataType = {
    nextItemIndex: number;
    contentUrl: string;
    owner: string;
  };
  
  export type ItemDataType = {
    is_initialized: boolean;
    collection_address: string;
    owner_address: string;
    index: string;
    content: string;
  }
  
  export type MasterDataType = {
    master: string;
    collection_creation_price: string;
    next_collection_index: string;
  }
  
  export type CollectionMasterDataType = {
    mint_limit: string;
    price: string;
    index_in_collection: string;
    master: string;
  }
  