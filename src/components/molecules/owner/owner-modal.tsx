import React from 'react';
import MotionModal from '@/components/atomics/motion-modal';
import UploadAvatar from '@/components/atomics/upload-avatar';
import { InfoModal } from '@/components/atomics/info-modal';
import { ModalState, OwnerState } from '@/types/owner-edit';

interface OwnerModalsProps {
  modalState: ModalState;
  ownerData: OwnerState;
  address: string;
  onUpdateAvatar: (file: File) => void;
  onUpdateBackground: (file: File) => void;
  onCloseAvatarModal: () => void;
  onCloseBackgroundModal: () => void;
  onCloseReportModal: () => void;
}

const OwnerModals: React.FC<OwnerModalsProps> = ({
  modalState,
  ownerData,
  address,
  onUpdateAvatar,
  onUpdateBackground,
  onCloseAvatarModal,
  onCloseBackgroundModal,
  onCloseReportModal
}) => {
  
  return (
    <>
      <MotionModal
        isOpen={modalState.showAvatarModal}
      >
        <UploadAvatar
          title="AVATAR"
          onAvatarChange={(file) => {
            onUpdateAvatar(file);
            onCloseAvatarModal();
          }}
          onClose={onCloseAvatarModal}
        />
      </MotionModal>

      <MotionModal
        isOpen={modalState.showBackgroundModal}
      >
        <UploadAvatar
          title="BACKGROUND"
          onAvatarChange={(file) => {
            onUpdateBackground(file);
            onCloseBackgroundModal();
          }}
          onClose={onCloseBackgroundModal}
        />
      </MotionModal>

      <MotionModal
        isOpen={modalState.showReportModal}
      >
        <InfoModal
          onClose={onCloseReportModal}
          ownerData={ownerData}
          address={address}
        />
      </MotionModal>
    </>
  );
};

export default OwnerModals; 