import { useEffect, useState } from "react";
import { backend } from "@/services/backend";

export function useWhitelistStatus({
  enabled,
  wallet,
  collection,
}: {
  enabled: boolean;
  wallet?: string;
  collection?: string;
}) {
  const [isWhitelisted, setIsWhitelisted] = useState<boolean | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchWhitelistStatus = async () => {
      if (!enabled || !wallet || !collection) return;
      setLoading(true);
      const status = await backend.getWhitelistStatus(wallet, collection);
      setIsWhitelisted(status);
      setLoading(false);
    };

    fetchWhitelistStatus();
  }, [enabled, wallet, collection]);

  return { isWhitelisted, loading };
}
