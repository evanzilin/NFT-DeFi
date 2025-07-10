import React, { useEffect, useMemo, useState } from "react";
import { useTonConnectUI } from "@tonconnect/ui-react";
import { useTonConnect } from "../hooks/useTonConnect";

const TonConnectBtn = () => {
    const { connected, wallet } = useTonConnect();
    const [tonConnectUI] = useTonConnectUI();
    const [pending, setPending] = useState(false);

    const connectWallet = async () => {
        if (pending) return;
        setPending(true);
        try {
            await tonConnectUI.openModal();
        } catch (error) {
            console.error("Failed to open wallet connection modal:", error);
        }
        setPending(false);
    }

    return (
      <div className="btn connectBtn" onClick={connectWallet}>
           <p>
             {connected ? `Connected: ${wallet?.slice(0, 6)}...${wallet?.slice(-4)}` : "Connect wallet"}
           </p>
      </div>
    );
};
  
  export default TonConnectBtn;