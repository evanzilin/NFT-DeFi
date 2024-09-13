import { useEffect, useState } from "react";
import { Address, fromNano, OpenedContract, toNano } from "@ton/core";
import { CollectionMintMsg, SimpleNFTMaster } from "../contracts/SimpleNFTMaster/tact_SimpleNFTMaster";
import { useAsyncInitialize } from "./useAsyncInitialize";
import { useTonClient } from "./useTonCLient";
import { masterTonContract } from "../config";
import { useTonConnect } from "./useTonConnect";
import { SimpleNFTCollection, Withdraw } from "../contracts/SimpleNFTMaster/tact_SimpleNFTCollection";

const sleep = (time: number) => new Promise((resolve) => setTimeout(resolve, time))

export function useMasterContract() {
    const { client } = useTonClient();
    const {wallet, sender} = useTonConnect();
    const [balance, setBalance] = useState<string | null>();

    const masterContract = useAsyncInitialize(async() => {
        if (!client || !wallet) return;

        const contract: any = SimpleNFTMaster.fromAddress(Address.parse(masterTonContract));

        return client.open(contract) as OpenedContract<SimpleNFTMaster>
    }, [client, wallet])

    const collectionContract = useAsyncInitialize(async() => {
        if(!masterContract || !client || !wallet) return;

        const cllectionIndex = await masterContract.getGetNextCollectionIndex();

        const collectionAddress = await masterContract.getGetCollectionAddress(
            cllectionIndex,
            Address.parse(Address.parse(wallet!).toString()),
            1n,
            1000n,
            false,
            false,
            "Collection",
            "",
            ""
        )

        const contract: any = SimpleNFTCollection.fromAddress(collectionAddress);

        return client.open(contract)
    }, [masterContract]);

    useEffect(()=>{
        async function getBalance() {
            if(!collectionContract) return 
            setBalance(null)
            const balance = (await collectionContract.getGetCollectionData()).itemPrice
            setBalance(fromNano(balance))
            await sleep(5000)
            getBalance()
        }

        getBalance()

    }, [collectionContract])

    return {
        collectionAddress: collectionContract?.address.toString(),
        balance: balance,
        mint: async () => {
            return new Promise((resolve, reject) => {
                if (!wallet) {
                    resolve(false);
                    return;
                }

                console.log("Owner address: ", wallet, Address.parse(wallet))
    
                const message: CollectionMintMsg = {
                    $$type: "CollectionMintMsg",
                    owner: Address.parse(wallet),
                    itemPrice: 5000000000n,
                    mintLimit: 10000n, 
                    saleable: false, 
                    editable: false,
                    title: "Candyman", 
                    image: "example.png", 
                    metadata: JSON.stringify({damage: 1})
                }
    
                masterContract?.send(sender, {
                    value: toNano("1.5")
                }, message).then((result) => {
                    console.log("Result: ", result);
                    resolve(true)
                }).catch((e) => {
                    console.log("Error: ", e);
                    resolve(false)
                })
            })
        },
        withdraw: async () => {
            return new Promise((resolve, reject) => {
                if (!wallet) {
                    resolve(false);
                    return;
                }

                const message: any = { // Withdraw
                    $$type: "withdraw",
                } 

                masterContract?.send(sender, {
                    value: toNano("0.3")
                }, "withdraw").then((result) => {
                    console.log("Result: ", result);
                    resolve(true)
                }).catch((e) => {
                    console.log("Error: ", e);
                    resolve(false)
                })
            })
        }
    }
}