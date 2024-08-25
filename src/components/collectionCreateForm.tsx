import React, { useEffect, useState } from "react";
import MintCollectionBtn from "./mintCollectionBtn";

const CollectionCreateForm = () => {

  
  return (
    <div className="form">
      <p>Collection name: </p>
      <input type="text" />
      <p>Mint limit: </p>
      <input type="text" />
      <p>Price in TON: </p>
      <input type="text" />
      <p>Mint limit: </p>
      <input type="text" />
      <p>Metadata: </p>
      <input type="text" />
      <MintCollectionBtn />
    </div>
  );
};

export default CollectionCreateForm;
