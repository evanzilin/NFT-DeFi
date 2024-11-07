import { Address, OpenedContract } from "@ton/core";
import { useAsyncInitialize } from "./useAsyncInitialize";
import { useTonClient } from "./useTonCLient";
import { useTonConnect } from "./useTonConnect";
import { hexToString } from "../utils/mint";
import { NftItem } from "../contracts/SimpleNftMaster/tact_NftItem";

export function useItemContract() { 
    const { client } = useTonClient();
    const {wallet, sender} = useTonConnect();
    
    const customItem = (address: string) => {
        return useAsyncInitialize(async() => {
            if (!client || !wallet) return;

            console.log("Address: ", address)
    
            const contract: any = NftItem.fromAddress(Address.parse(address));
    
            return client.open(contract) as OpenedContract<NftItem>
        }, [client, wallet])
    }

    return {
        getNftData: async (address: string) => {
             return new Promise(async (resolve, reject) => {
                try {
                const data = await customItem(address)?.getGetNftData();
                const unwrappedData = {
                    is_initialized: data?.is_initialized,
                    index: Number(data?.index),
                    owner: data?.owner_address,
                    content: hexToString(String(data?.individual_content))
                }
                resolve(unwrappedData);
                } catch (e) {
                    reject("Nft contract not available or not an NFT contract")
                }
             })
        }
    }
}