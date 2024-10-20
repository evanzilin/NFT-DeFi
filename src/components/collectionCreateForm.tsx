import React, { ChangeEvent, useEffect, useState } from "react";
import MintCollectionBtn, { MintCollectionData } from "./mintCollectionBtn";
import { useParams } from "react-router-dom";
import { BACKEND_URL } from "../config";

const CollectionCreateForm = () => {

  const [formData, setFormData] = useState<MintCollectionData>({})
  const [fileUrl, setFileUrl] = useState<string | null>(null);

  const updateFormData = (param: keyof MintCollectionData) => {
      return (event: any) => {
          setFormData((prevData) => ({
            ...prevData,
            [param]: event.target.value || ""
          }));
      }
  }

  const fileBackendLoad = async (event: ChangeEvent<HTMLInputElement>) => {
      const files = event.target.files;
      if (files && files.length > 0) {
        const file = files[0];

        // Create a FormData object to send the file to the backend
        const formData = new FormData();
        formData.append('file', file);

        try {
            // Example: send the file to your backend (adjust the URL to your API)
            const response = await fetch(`${BACKEND_URL}files/loadphoto`, {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error('File upload failed');
            }

            const result = await response.json();
            // Assuming the backend returns the uploaded file URL
            setFileUrl(result.url);

            console.log('File uploaded successfully:', result.url);
        } catch (error) {
            console.error('Error uploading file:', error);
        }
      }
  }
  
  return (
    <div className="form">
      <p>Collection data url sample: </p>
      <p>Collection data:</p>
      <p>https://s.getgems.io/nft/c/66eb584daac141e834f514c1/meta.json</p>
      <p>Item data:</p>
      <p>https://s.getgems.io/nft/c/66eb584daac141e834f514c1/1/meta.json</p>
      <p>Collection photo file:</p>
      <input type="file" onChange={fileBackendLoad} />
      {fileUrl && (
                <div>
                    <p>File uploaded successfully:</p>
                    <a href={fileUrl} target="_blank" rel="noopener noreferrer">
                        {fileUrl}
                    </a>
                </div>
            )}
      <p>Collection data url: </p>
      <input type="text" value={formData.dataFile} onChange={updateFormData("dataFile")} />
      <p>Item data url: </p>
      <input type="text" value={formData.itemFile} onChange={updateFormData("itemFile")} />
      <p>Mint limit: </p>
      <input type="number" value={formData.mintLimit} onChange={updateFormData("mintLimit")} />
      <p>Price in TON: </p>
      <input type="text" value={formData.price} onChange={updateFormData("price")} />
      <p>Royalty %: </p>
      <input type="text" value={formData.royaltyPercent} onChange={updateFormData("royaltyPercent")} />
      <MintCollectionBtn data={formData} />
    </div>
  );
};

export default CollectionCreateForm;
