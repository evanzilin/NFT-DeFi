import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCollectionContract } from "@/hooks/useCollectionContract";
import { useTonConnect } from "@/hooks/useTonConnect";
import BalanceBar from "@/components/atomics/balance-bar";
import { WITHDRAW_LIMIT_BALANCE } from "@/constants/owner-edit";

interface WithdrawManagerProps {
  collection: string;
  walletAddress: string;
  refreshDelay?: number;
}

const WithdrawManager: React.FC<WithdrawManagerProps> = ({
  collection,
  walletAddress,
  refreshDelay = 20000,
}) => {
  const { withdrawEstimate, getAddressBalance } = useCollectionContract();

  const [displayBalance, setDisplayBalance] = useState(0);
  const [updateTrigger, setUpdateTrigger] = useState(false);

  useEffect(() => {
    if (collection) {
      getAddressBalance(collection)
        .then((balance) => {
          if (balance) {
            setDisplayBalance(Number(balance) / 1e9);
          }
        })
        .catch(console.error);
    }
  }, [collection, updateTrigger]);

  const handleWithdraw = async () => {
    try {
      await withdrawEstimate(collection, walletAddress);
      setTimeout(() => {
        setUpdateTrigger((prev) => !prev);
      }, refreshDelay);
    } catch (e) {
      console.error(e);
    }
  };

  return (
  <BalanceBar
    count={displayBalance}
    onClick={handleWithdraw}
    isDisabled={displayBalance < WITHDRAW_LIMIT_BALANCE}
  />
  );
};

export default WithdrawManager;
