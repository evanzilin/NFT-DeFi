import React, { useEffect, useMemo, useState } from "react";
import { theOpenNetworkAuth, tonPreconnect } from "../functions";
import { TonConnectUIProvider, useTonConnectUI } from "@tonconnect/ui-react";


const MintCollectionBtn = () => {

    const [pending, Pending] = useState(false);
    const [tonConnectUI, setOptions] = useTonConnectUI();


    const mintCollection = async () => {

        const transaction = {
            validUntil: new Date().getTime() + 100000,
            messages: [
                {
                    address: "", // destination address
                    amount: "2" //Toncoin in nanotons
                }
            ]
        }

        if (pending) return;
        Pending(true);
        tonConnectUI.sendTransaction(transaction);
        Pending(false);
    }

    return (
      <div className="btn connectBtn" onClick={mintCollection}>
           <p>
             {"Mint NFT collection"}
           </p>
      </div>
    );
  };
  
  export default MintCollectionBtn;

// const [tonConnectUI, setOptions] = useTonConnectUI();