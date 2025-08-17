import React from "react";
import OwnerAvatar from "@/components/molecules/owner/owner-avatar";
import ContractCard from "@/components/atomics/contract-card";
import ImageUploadButton from "@/components/atomics/image-upload-button";
import EditButton from "@/components/atomics/edit-button";
import ReportButton from "@/components/atomics/report-button";
import ShareUrl from "@/components/atomics/share-url";
import CancelButton from "@/components/atomics/cancel-button";
import Input from "@/components/atomics/Input";
import { ViewState, OwnerState } from "@/types/owner-edit";
import { OWNER_EDIT_CONSTANTS } from "@/constants/owner-edit";
import { ownerEditUtils } from "@/utils/owner-edit";
import { NftIndexCounter } from "@/components/atomics/index-counter";

interface OwnerHeaderProps {
  ownerData: OwnerState;
  viewState: ViewState;
  address: string;
  walletAddress: string | null;
  onUpdateOwnerData: (data: Partial<OwnerState>) => void;
  onUpdateBackground: (file: File, nftNumber: string | null) => void;
  onUpdateAvatar: (file: File, nftNumber: string | null) => void;
  onRemoveAvatar: () => void;
  onShowEdit: () => void;
  onShowBackgroundModal: () => void;
  onShowAvatarModal: () => void;
  onShowReportModal: () => void;
}

const OwnerHeader: React.FC<OwnerHeaderProps> = ({
  ownerData,
  viewState,
  address,
  walletAddress,
  onUpdateOwnerData,
  onUpdateBackground,
  onUpdateAvatar,
  onRemoveAvatar,
  onShowEdit,
  onShowBackgroundModal,
  onShowAvatarModal,
  onShowReportModal,
}) => {
  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateOwnerData({ username: e.target.value });
  };

  // Wrapper functions to match ImageUploadButton interface
  const handleBackgroundUpdate = (file: File | null) => {
    if (file) onUpdateBackground(file, null);
  };

  const handleAvatarUpdate = (file: File | null) => {
    if (file) onUpdateAvatar(file, null);
  };
  // May be 0 index
  const avatarIndex = ownerData.extendInfo?.avatar_index_in
  const backgroundIndex = ownerData.extendInfo?.background_index_in
  console.log( "Indexes:", avatarIndex, backgroundIndex  );

  return (
    <div className="relative w-full custom-aspect-430-180">
      {ownerData.extendInfo?.background_index_in !== null &&
        ownerData.extendInfo?.background_index_in !== undefined && (
          <NftIndexCounter index={ownerData.extendInfo.background_index_in} />
        )}
      <img
        src={ownerData.background}
        className={`${viewState.isEditView ? "opacity-40" : ""}`}
        alt="background"
      />

      {viewState.isEditView && (
        <ImageUploadButton
          className="absolute top-[24px] right-[24px]"
          maxResolution={OWNER_EDIT_CONSTANTS.BACKGROUND_MAX_RESOLUTION}
          maxFileSize={OWNER_EDIT_CONSTANTS.MAX_BACKGROUND_SIZE_MB}
          onFileSelect={handleBackgroundUpdate}
          onClick={onShowBackgroundModal}
        />
      )}

      {viewState.isOwnerView && viewState.showOwnerView && (
        <EditButton
          className={`${
            viewState.isEditView ? "opacity-40" : ""
          } absolute bottom-[-52px] left-[40px] z-[1] hover:cursor-pointer`}
          color={`${viewState.isEditView ? "white" : "#0099FE"}`}
          onClick={onShowEdit}
        />
      )}

      <ReportButton
        className={`${
          viewState.isEditView ? "opacity-40" : ""
        } w-[31px] h-[31px] absolute bottom-[-52px] right-[75px] z-[1] hover:cursor-pointer`}
        onClick={onShowReportModal}
      />

      <ShareUrl
        className={`${
          viewState.isEditView ? "opacity-40 pointer-events-none" : ""
        } absolute bottom-[-49px] right-[28px] z-[1] hover:cursor-pointer`}
        buttonColor={`${viewState.isEditView ? "white" : "#0099FE"}`}
        path={`owner/${address}`}
        walletAddress={walletAddress}
      />

      <div className="w-full absolute left-[50%] translate-x-[-50%] translate-y-[-80px] flex flex-col items-center justify-center">
        <div className="relative">
          {avatarIndex !== undefined && (
            <div className="absolute bottom-[2px] left-[50%] translate-x-[-50%] bg-blue-950 opacity-80 z-10 px-[10px] text-[12px] font-silkscreen text-white">
              #{ownerData.extendInfo?.avatar_index_in}
            </div>
          )}
          <OwnerAvatar
            className={`${viewState.isEditView ? "opacity-40" : ""} w-[143px]`}
            image={ownerData.avatar}
          />

          {viewState.isEditView && (
            <>
              <ImageUploadButton
                className="absolute z-[10] top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
                maxResolution={OWNER_EDIT_CONSTANTS.AVATAR_MAX_RESOLUTION}
                maxFileSize={OWNER_EDIT_CONSTANTS.MAX_AVATAR_SIZE_MB}
                onFileSelect={handleAvatarUpdate}
                onClick={onShowAvatarModal}
              />
              {!ownerEditUtils.isDefaultAvatar(ownerData.avatar) && (
                <CancelButton
                  className="absolute z-[11] top-[0%] right-[0%] w-[31px] h-[31px]"
                  color="red"
                  onClick={onRemoveAvatar}
                />
              )}
            </>
          )}
        </div>

        <div
          className={`${viewState.isEditView ? "opacity-100" : ""} text-[32px]`}
        >
          {!viewState.isEditView ? (
            <span>{ownerData.username}</span>
          ) : (
            <Input
              className="w-[calc(100vw-60px)] h-[32px] text-[32px] -mt-[15px] mb-[20px]"
              value={ownerData.username}
              onChange={handleUsernameChange}
            />
          )}
        </div>

        <ContractCard
          className={`${
            viewState.isEditView ? "opacity-40 pointer-events-none" : ""
          } pt-[10px] pb-[10px] w-[calc(100vw-61px)] max-w-[374px]`}
          length={12}
          text="WALLET"
          address={address}
        />
      </div>
    </div>
  );
};

export default OwnerHeader;
