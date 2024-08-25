import React, { useEffect, useMemo, useState } from "react";
import { theOpenNetworkAuth, tonPreconnect } from "../functions";
import { useTonConnectUI } from "@tonconnect/ui-react";
import { useMasterContract } from "../hooks/useMasterContract";
import { useCollectionContract } from "../hooks/useCollectionContract";


const MintItemBtn = () => {

    const [pending, Pending] = useState(false);
    const [tonConnectUI, setOptions] = useTonConnectUI();
    const { mint } = useCollectionContract();


    const mintItem = async () => {

        if (pending) return;
        Pending(true);
        await mint();
        Pending(false);
    }

    return (
      <div className="btn connectBtn" onClick={mintItem}>
           <p>
             {"Mint NFT item"}
           </p>
      </div>
    );
  };
  
  export default MintItemBtn;

// const [tonConnectUI, setOptions] = useTonConnectUI();