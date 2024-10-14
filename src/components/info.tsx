import React, { useEffect, useMemo, useState } from "react";
import { theOpenNetworkAuth, tonPreconnect } from "../functions";
import { useTonConnect } from "../hooks/useTonConnect";
import { addWallet } from "../utils/storage";

const TonInfo = () => {
    const {connected, wallet} = useTonConnect();

    useEffect(() => {
      if (wallet) {
        addWallet(wallet)
      }
    })

    return (
      <div className="btn connectBtn">
           <p>
             Connected: {connected ? "yes" :"no"}
           </p>
           <p>
             Wallet: {wallet}
           </p>
      </div>
    );
  };
  
export default TonInfo;