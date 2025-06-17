import { useEffect, useState } from "react";
import { backend } from "@/services/backend";
import { UserProfileFullData } from "@/services/backend";
import { useCollectionContract } from "./useCollectionContract";
import { useTonConnect } from "./useTonConnect";
import { requestProfilePrice } from "./useCollectionContract";
import { useSnackbar } from "notistack";
interface UseWhitelistStatusProps {
  enabled: boolean;
  wallet: string | null;
  collection: string;
}

export function useWhitelistStatus({
  enabled,
  wallet,
  collection,
}: UseWhitelistStatusProps) {
  const snackbar = useSnackbar();
  const { connected, fetchBalance } = useTonConnect();
  const [isWhitelisted, setIsWhitelisted] = useState<boolean | null>(null);
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const [userProfile, setUserProfile] = useState<UserProfileFullData | null>(null);
  const [showWalletConnectionModal, setShowWalletConnectionModal] = useState<boolean>(false);
  const {
    requestProfile,
    updateWhitelist,
    updateWhitelistMultiple,
  } = useCollectionContract();

  useEffect(() => {
    if (connected) {
      setShowWalletConnectionModal(false);
    }
  }, [connected]);


  useEffect(() => {
    const fetchWhitelistData = async () => {
      if (!enabled || !wallet || !collection) {
        setIsWhitelisted(null);
        setUserProfile(null);
        return;
      }

      setIsChecking(true);

      try {
        const [status, profile] = await Promise.all([
          backend.getWhitelistStatus(wallet, collection),
          backend.getUserCollectionProfile(wallet, collection),
        ]);
        console.log(status, profile, "status, profile");
        setIsWhitelisted(status);
        setUserProfile(profile);
      } catch (error) {
        console.error("Failed to fetch whitelist or profile data:", error);
        setIsWhitelisted(null);
        setUserProfile(null);
      } finally {
        setIsChecking(false);
      }
    };

    fetchWhitelistData();

  }, [enabled, wallet, collection]);

  const handleRequestProfile = async () => {
    if (!wallet) {
      snackbar.enqueueSnackbar("Please connect your wallet first", {
        variant: "error",
        autoHideDuration: 1000,
      });
      setShowWalletConnectionModal(true);
      return;
    }
    if (!collection) return false;
    const balance = await fetchBalance();
    if (balance && Number(balance) < Number(requestProfilePrice)) {
      snackbar.enqueueSnackbar("Insufficient balance", {
        variant: "error",
        autoHideDuration: 1000,
      });
      return;
    }
    const result = await requestProfile(collection);
    console.log(result, "result");
    if (result) {
      const updatedProfile = await backend.getUserCollectionProfile(wallet, collection);
      console.log(updatedProfile, "updatedProfile");
      setUserProfile(updatedProfile);
      setIsWhitelisted(true);
    }
    return result;
  };

  return {
    isWhitelisted,
    isChecking,
    userProfile,
    requestProfile: handleRequestProfile,
    updateWhitelist,
    updateWhitelistMultiple,
    showWalletConnectionModal,
    setShowWalletConnectionModal,
  };
}
