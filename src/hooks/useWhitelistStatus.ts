import { useEffect, useState } from "react";
import { backend } from "@/services/backend";
import { UserProfileFullData } from "@/services/backend";
import { useCollectionContract } from "./useCollectionContract";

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
  const [isWhitelisted, setIsWhitelisted] = useState<boolean | null>(null);
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const [userProfile, setUserProfile] = useState<UserProfileFullData | null>(
    null
  );
  const {
    requestProfile,
    updateWhitelist,
    updateWhitelistMultiple,
  } = useCollectionContract();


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
        setIsWhitelisted(status);
        setUserProfile(profile);
      } catch (error) {
        console.error("Failed to fetch whitelist or profile data:", error);
        setIsWhitelisted(false);
        setUserProfile(null);
      } finally {
        setIsChecking(false);
      }
    };

    fetchWhitelistData();

  }, [enabled, wallet, collection]);

  const handleRequestProfile = async () => {
    if (!collection) return false;
    const result = await requestProfile(collection);
    if (result && wallet) {
      const updatedProfile = await backend.getUserCollectionProfile(wallet, collection);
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
  };
}
