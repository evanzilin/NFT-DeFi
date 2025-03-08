import { LocalUserData, NftInfo } from "../types";

export const localStorageItemName = "USER_HISTORY";
export const storageUpdateEvent = "storageUpdate";
export const defaultStorage: LocalUserData = {
    wallets: [],
    nfts: [],
    collections: []
}

const updateEvent = new Event(storageUpdateEvent);

export function getUserAddressHistory(): LocalUserData {
    const data = localStorage.getItem(localStorageItemName);
    return data ? JSON.parse(data) : defaultStorage;
}

export function addWallet(wallet: string): void {
    const userData = getUserAddressHistory();
    if (!userData.wallets.includes(wallet)) {
        userData.wallets.push(wallet);
        localStorage.setItem(localStorageItemName, JSON.stringify(userData));
    }
    window.dispatchEvent(updateEvent)
}

export function addNft(nft: NftInfo): void {
    const userData = getUserAddressHistory();
    const exists = userData.nfts.some(existingNft => 
        existingNft.address === nft.address && existingNft.collection === nft.collection
    );
    if (!exists) {
        userData.nfts.push(nft);
        localStorage.setItem(localStorageItemName, JSON.stringify(userData));
    }
    window.dispatchEvent(updateEvent)
}

export function addCollection(collection: string): void {
    const userData = getUserAddressHistory();
    if (!userData.collections.includes(collection)) {
        userData.collections.push(collection);
        localStorage.setItem(localStorageItemName, JSON.stringify(userData));
    }
    window.dispatchEvent(updateEvent)
}

export function removeWallet(wallet: string): void {
    const userData = getUserAddressHistory();
    const updatedWallets = userData.wallets.filter(existingWallet => existingWallet !== wallet);
    userData.wallets = updatedWallets;
    localStorage.setItem(localStorageItemName, JSON.stringify(userData));
    window.dispatchEvent(updateEvent)
}

export function removeNft(nft: NftInfo): void {
    const userData = getUserAddressHistory();
    const updatedNfts = userData.nfts.filter(existingNft =>
        !(existingNft.address === nft.address && existingNft.collection === nft.collection)
    );
    userData.nfts = updatedNfts;
    localStorage.setItem(localStorageItemName, JSON.stringify(userData));
    window.dispatchEvent(updateEvent)
}

export function removeCollection(collection: string): void {
    const userData = getUserAddressHistory();
    const updatedCollections = userData.collections.filter(existingCollection => existingCollection !== collection);
    userData.collections = updatedCollections;
    localStorage.setItem(localStorageItemName, JSON.stringify(userData));
    window.dispatchEvent(updateEvent)
}

export const generateBlackSquare = (width: number, height: number): string => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
  
    if (ctx) {
      ctx.fillStyle = "#000"; // Чёрный цвет
      ctx.fillRect(0, 0, width, height);
    }
  
    return canvas.toDataURL("image/png");
  };

export const getVideoFrame = (videoSrc: string, seekTime = 0.1): Promise<string> => {
    return new Promise((resolve) => {
      const video = document.createElement("video");
      video.src = videoSrc;
      video.crossOrigin = "anonymous";
      video.muted = true;
      video.preload = "metadata";
  
      video.onloadeddata = () => {
        video.currentTime = seekTime;
      };
  
      video.onseeked = () => {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth || 512;
        canvas.height = video.videoHeight || 512;
        const ctx = canvas.getContext("2d");
  
        if (ctx) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/png"));
        } else {
          resolve(generateBlackSquare(256, 256));
        }
      };
  
      video.onerror = () => {
        resolve(generateBlackSquare(256, 256));
      };
    });
};;

export async function imageVideoPreloader (url: string): Promise<{
    mimeType: string;
    file: Buffer;
    frame?: string;
}> {
    const response = await fetch(url);
    
    if (!response.ok) {
        throw new Error(`Failed to fetch image: ${response.status} ${response.statusText}`);
    }
    
    const mimeType = response.headers.get("content-type") || "unknown";
    const file = Buffer.from(await response.arrayBuffer());

    if (mimeType.startsWith("video/")) {
        return new Promise((resolve, reject) => {
             getVideoFrame(url).then((frame) => {
                resolve({ mimeType, file, frame }); 
             }).catch((e) => {
                console.log(e)
                const frame = generateBlackSquare(256, 256);
                return { mimeType, file, frame };
             })
        })
    }
    
    return { mimeType, file };
}

