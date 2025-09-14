import { ProfileExtendedInfo } from "@/services/backend";
import { OwnerCollectionData } from "./collection";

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
    background: string;
    backgroundId: number;
    info: string;
    stats: OwnerStat[];
    socials: OwnerSocial[];
  }
  
  export interface OwnerFiles {
    avatar: File | null;
    avatarNftNumber: string | null;
    avatarIndex: number | null;
    background: File | null;
    backgroundNftNumber: string | null;
    backgroundIndex: number | null;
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
    collectionData?: OwnerCollectionData[]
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