import { BACKEND_URL } from "../config";
import { CollectionStandardData } from "../types";

export async function mintNftCollection (data: {
    mintLimit: number,
    tonPrice: number,
    owner: string
}) {
    
}

export async function getCollectionData (address: string): Promise<CollectionStandardData> {
    const dataUrl = `${BACKEND_URL}collectiondata/${address}`;
    return new Promise (async (resolve, reject) => {
        const collectionDataRequest = await fetch(dataUrl);
        if (collectionDataRequest.status !== 200) {
            reject("Failed to get data");
        }
        const fastServerRequestResult = await collectionDataRequest.json();
        const collectionDataUrl = fastServerRequestResult.collection?.contentUrl;
        if (!collectionDataUrl) {
            reject("Collection data unknown")
        }
        const collectionInfoRequest = await fetch(collectionDataUrl);
        if (collectionInfoRequest.status !== 200) {
            reject("Failed to get collection info")
        }
        const collectionInfo: CollectionStandardData = await collectionInfoRequest.json();
        console.log("Received:", collectionInfo)
        resolve(collectionInfo);
    })
}