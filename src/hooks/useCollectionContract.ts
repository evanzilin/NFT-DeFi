import { useEffect, useState } from "react";
import { Address, fromNano, OpenedContract, toNano } from "ton-core";
import { CollectionMintMsg, SimpleNFTMaster } from "../contracts/SimpleNFTMaster/tact_SimpleNFTMaster";
import { useAsyncInitialize } from "./useAsyncInitialize";
import { useTonClient } from "./useTonCLient";
import { collectionVacuumContract, masterTonContract } from "../config";
import { useTonConnect } from "./useTonConnect";
import { SimpleNFTCollection, Withdraw } from "../contracts/SimpleNFTMaster/tact_SimpleNFTCollection";
import { VacuumNft } from "../contracts/VacuumNft/tact_VacuumNft";

const sleep = (time: number) => new Promise((resolve) => setTimeout(resolve, time))

export function useCollectionContract() {
    const { client } = useTonClient();
    const {wallet, sender} = useTonConnect();
    const [balance, setBalance] = useState<string | null>();

    const vacuumContract = useAsyncInitialize(async() => {
        if (!client || !wallet) return;

        const contract = VacuumNft.fromAddress(Address.parse(collectionVacuumContract));

        return client.open(contract) as OpenedContract<VacuumNft>
    }, [client, wallet])

    useEffect(()=>{
        async function getBalance() {
            if(!vacuumContract) return 
            setBalance(null)
            const balance = (await vacuumContract.getGetCollectionData()).next_item_index;
            setBalance(fromNano(balance))
            await sleep(5000)
            getBalance()
        }

        getBalance()

    }, [vacuumContract])

    return {
        collectionAddress: vacuumContract?.address.toString(),
        balance: balance,
        mint: async () => {
            return new Promise((resolve, reject) => {
                if (!wallet) {
                    resolve(false);
                    return;
                }

                console.log("Owner address: ", wallet, Address.parse(wallet))

                vacuumContract?.send(sender, {
                    value: toNano("0.3")
                }, "Mint").then((result) => {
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