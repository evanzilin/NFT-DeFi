import { useState } from 'react';
import { WhitelistEntry } from '@/types/whitelist';

const useWhitelistSelection = (initialData: WhitelistEntry[]) => {
  const [whitelist, setWhitelist] = useState(initialData);

  const toggleSelect = (id: number) => {
    setWhitelist(prev =>
      prev.map(entry =>
        entry.id === id ? { ...entry, selected: !entry.selected } : entry
      )
    );
  };

  const selected = whitelist.filter(e => e.selected);
  return {
    whitelist,
    toggleSelect,
    selected,
    setWhitelist,
  };
}

export default useWhitelistSelection;