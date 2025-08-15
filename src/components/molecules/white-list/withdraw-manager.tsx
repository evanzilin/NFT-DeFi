import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCollectionContract } from "@/hooks/useCollectionContract";
import { useTonConnect } from "@/hooks/useTonConnect";
import BalanceBar from "@/components/atomics/balance-bar";

interface WithdrawManagerProps {
  refreshDelay?: number; 
}

const WithdrawManager: React.FC<WithdrawManagerProps> = ({ refreshDelay = 20000 }) => {
  const { collection } = useParams();
  const { withdrawEstimate, getAddressBalance } = useCollectionContract();
  const { wallet } = useTonConnect();

  const [displayBalance, setDisplayBalance] = useState(0);
  const [updateTrigger, setUpdateTrigger] = useState(false);

  useEffect(() => {
    if (collection) {
      getAddressBalance(collection)
        .then(balance => {
          if (balance) {
            setDisplayBalance(Number(balance) / 1e9);
          }
        })
        .catch(console.error);
    }
  }, [collection, updateTrigger]);

  const handleWithdraw = async () => {
    if (!collection || !wallet) return;
    try {
      await withdrawEstimate(collection, wallet);
      setTimeout(() => {
        setUpdateTrigger(prev => !prev);
      }, refreshDelay);
    } catch (e) {
      console.error(e);
    }
  };

  if (displayBalance <= 0) return null;

  return <BalanceBar count={displayBalance} onClick={handleWithdraw} />;
};

export default WithdrawManager;