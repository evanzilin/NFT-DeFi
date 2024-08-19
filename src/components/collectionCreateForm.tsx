import React, { useEffect, useState } from "react";

const CollectionCreateForm = () => {
  return (
    <div className="form">
      <p>Collection name: </p>
      <input type="text" />
      <p>Mint limit: </p>
      <input type="text" />
      <p>Price in TON: </p>
      <input type="text" />
      <p>Unique: </p>
      <input type="checkbox" />
      <p>Mint limit: </p>
      <input type="text" />
      <p>Metadata: </p>
      <input type="text" />
    </div>
  );
};

export default CollectionCreateForm;
