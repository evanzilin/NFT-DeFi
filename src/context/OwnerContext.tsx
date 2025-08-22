import * as React from 'react';
import { createContext, useContext, ReactNode, useState, useEffect } from 'react';
import { useSearchParams, useParams } from 'react-router-dom';

interface OwnerContextType {
  isEditView: boolean;
  setIsEditView: (value: boolean) => void;
  isOwnerView: boolean;
  setIsOwnerView: (value: boolean) => void;
}

const OwnerContext = createContext<OwnerContextType | undefined>(undefined);

export function OwnerProvider({ children }: { children: ReactNode }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { address } = useParams();
  const [isEditView, setIsEditView] = useState(false);
  const [isOwnerView, setIsOwnerView] = useState(true);

  useEffect(() => {
    if (address) {
      const viewFromParams = searchParams.get('view');
      if (viewFromParams) {
        setIsOwnerView(viewFromParams === 'owner');
      }
    }
  }, [address, searchParams]);

  const setIsOwnerViewWithParams = (value: boolean) => {
    setIsOwnerView(value);
    
    if (address) {
      const newParams = new URLSearchParams(searchParams);
      newParams.set('view', value ? 'owner' : 'user');
      setSearchParams(newParams, { replace: true });
    }
  };

  return (
    <OwnerContext.Provider value={{ 
      isEditView, 
      setIsEditView, 
      isOwnerView, 
      setIsOwnerView: setIsOwnerViewWithParams 
    }}>
      {children}
    </OwnerContext.Provider>
  );
}

export function useOwner() {
  const context = useContext(OwnerContext);
  if (context === undefined) {
    throw new Error('useOwner must be used within an OwnerProvider');
  }
  return context;
}