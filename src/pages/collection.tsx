import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Section from "../components/section";
import MintItemBtn from "../components/mintItemBtn";
import Header from "../components/header";
import DisplayAddressList from "../components/displayAddress";
import { useTonConnect } from "../hooks/useTonConnect";
import { getCollectionDataFromBackend } from "../functions/mintCollection";
import { CollectionStandardData } from "../types";
import { getFileStorageUrl, getFileStorageUrlSync } from "@/utils/storage"; // 🔹 импорт функции

const SingleCollectionPage = () => {
  const { collection } = useParams();
  const { network } = useTonConnect();

  const [collectionInfo, setCollectionInfo] =
    useState<CollectionStandardData | null>(null);
  const [coverImg, setCoverImg] = useState<string | null>(null);
  const [mainImg, setMainImg] = useState<string | null>(null);

  const cleanedCollection = collection?.split("?")[0];

  if (!cleanedCollection) {
    return (
      <div className="app">
        <div className="snftBody">
          <Header />
          <div className="snftContent">
            <Section>
              <h1>Invalid collection</h1>
            </Section>
          </div>
        </div>
      </div>
    );
  }

  useEffect(() => {
    const fetchCollectionData = async () => {
      console.log("Fetching data...");
      try {
        const data = await getCollectionDataFromBackend(cleanedCollection);
        setCollectionInfo(data.standardData);

        if (data.standardData.cover_image) {
          const url = getFileStorageUrlSync(data.standardData.cover_image);
          console.log("Use url for cover:", url);
          setCoverImg(url);
        }
        if (data.standardData.image) {
          const url = getFileStorageUrlSync(data.standardData.image);
          setMainImg(url);
        }
      } catch (err) {
        alert(err);
      }
    };
    fetchCollectionData();
  }, [cleanedCollection]);

  return (
    <div className="app">
      <div className="snftBody">
        <Header />
        <div className="imgBlock">
          <p>Collection background:</p>
          {coverImg && (
            <img
              src={getFileStorageUrlSync(coverImg)}
              width={900}
              height={200}
            />
          )}
          <p>Collection image:</p>
          {mainImg && (
            <img
              src={getFileStorageUrlSync(mainImg)}
              width={200}
              height={200}
            />
          )}
        </div>
        <div className="snftContent">
          <Section>
            <MintItemBtn collection={cleanedCollection} />
          </Section>
        </div>
        <DisplayAddressList />
      </div>
    </div>
  );
};

export default SingleCollectionPage;
