import { ProfileExtendedInfo } from "@/services/backend";

export interface OwnerSocial {
    name: string;
    link: string;
  }
  
  export interface OwnerStat {
    title: string;
    subtitle: string;
    value: number;
    isVisible: boolean;
  }
  
  export interface OwnerState {
    extendInfo: ProfileExtendedInfo | null;
    username: string;
    avatar: string;
    avatarId: number;
    skinAvatarId: number;
    background: string;
    backgroundId: number;
    skinBackgroundId: number;
    info: string;
    stats: OwnerStat[];
    socials: OwnerSocial[];
  }
  
  export interface OwnerFiles {
    avatar: File | null;
    background: File | null;
  }
  
  export interface ViewState {
    isOwnerView: boolean;
    isEditView: boolean;
    showOwnerView: boolean;
    openCards: {
      info: boolean;
      social: boolean;
    };
  }
  
  export interface OwnerEditViewProps {
    className?: string;
    ownerDatas: any | null; // Using the existing OwnerData type
  }
  
  export interface OwnerStats {
    created_collections: number;
    minted_nfts: number;
    earned: number;
  }
  
  export interface ValidationResult {
    isValid: boolean;
    errors: string[];
  }
  
  export interface SaveResult {
    success: boolean;
    hasErrors: boolean;
    errors: string[];
  }
  
  export interface ModalState {
    showAvatarModal: boolean;
    showBackgroundModal: boolean;
    showReportModal: boolean;
  } 