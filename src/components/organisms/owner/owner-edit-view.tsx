import React from "react";
import { useParams } from "react-router-dom";
import { useWallet } from "@/context/WalletContext";
import { enqueueSnackbar } from "notistack";
import OwnerView from "@/components/atomics/owner-view";
import EditView from "@/components/atomics/edit-view";
import LoadingStatus from "@/components/atomics/loading-status";
import OwnerHeader from "@/components/molecules/owner/owner-header";
import OwnerStatsComponent from "@/components/molecules/owner/owner-stats";
import OwnerSections from "@/components/molecules/owner/owner-section";
import OwnerModals from "@/components/molecules/owner/owner-modal";
import { OwnerEditViewProps } from "@/types/owner-edit";
import { useOwnerData } from "@/hooks/useOwnerData";
import { useOwnerEditView } from "@/hooks/useOwnerEditView";
import { useOwnerValidation } from "@/hooks/useOwnerValidation";
import { useOwnerSave } from "@/hooks/useOwnerSave";
import { ownerEditUtils } from "@/utils/owner-edit";
import { OWNER_EDIT_CONSTANTS } from "@/constants/owner-edit";
import { backend } from "@/services/backend";
import OwnerCollection from "./owner-collection";
import { useOwner } from "@/context/OwnerContext";

const OwnerEditView: React.FC<OwnerEditViewProps> = ({
  className,
  ownerDatas,
}) => {
  const { address } = useParams<{ address: string }>();
  const { walletAddress } = useWallet();
  const { validateBeforeSave } = useOwnerValidation();
  const { isEditView } = useOwner();
  const { isSaving, saveOwnerData } = useOwnerSave();

  console.log("Collections to display:", ownerDatas?.collections);

  const {
    ownerData,
    setOwnerData,
    originalOwnerData,
    setOriginalOwnerData,
    isLoading,
    error,
    stats,
    hasChanges,
  } = useOwnerData(address || undefined, ownerDatas);

  const {
    viewState,
    modalState,
    files,
    toggleView,
    showEdit,
    exitEdit,
    openModal,
    closeModal,
    updateFile,
    resetFiles,
  } = useOwnerEditView(walletAddress, address || undefined);

  const handleUpdateOwnerData = (data: Partial<typeof ownerData>) => {
    setOwnerData((prev) => ({ ...prev, ...data }));
  };

  const handleUpdateAvatar = (
    file: File,
    nftNumber: string | null,
    index?: number
  ) => {
    if (file) {
      updateFile("avatar", file, nftNumber, index);
      console.log(nftNumber, "nftNumber", index, "index");
      setOwnerData((prev) => ({
        ...prev,
        avatar: ownerEditUtils.createFilePreviewUrl(file),
        extendInfo: prev.extendInfo
          ? {
              ...prev.extendInfo,
              avatar_index_in: index ?? null,
            }
          : null,
      }));
    }
  };

  const handleUpdateBackground = (
    file: File,
    nftNumber: string | null,
    index?: number
  ) => {
    if (file) {
      updateFile("background", file, nftNumber, index);
      console.log(nftNumber, "nftNumber", index, "index");
      setOwnerData((prev) => ({
        ...prev,
        background: ownerEditUtils.createFilePreviewUrl(file),
        backgroundIndex: index,
        extendInfo: prev.extendInfo
          ? {
              ...prev.extendInfo,
              background_index_in: index ?? null,
            }
          : null,
      }));
    }
  };

  const handleRemoveAvatar = () => {
    const nftAvatar = ownerData.extendInfo?.avatar_address;
    if (nftAvatar) {
      backend.deSelectUserSkin("avatar");
    } else {
      updateFile("avatar", null, null);
    }
    setOwnerData((prev) => ({
      ...prev,
      avatar: OWNER_EDIT_CONSTANTS.DEFAULT_AVATAR,
      avatarId: -1,
      extendInfo: prev.extendInfo
        ? {
            ...prev.extendInfo,
            avatar_index_in: null,
          }
        : null,
    }));
  };

  const handleUpdateInfo = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setOwnerData((prev) => ({
      ...prev,
      info: e.target.value,
    }));
  };

  const handleUpdateStats = (index: number) => {
    setOwnerData((prev) => ({
      ...prev,
      stats: ownerEditUtils.updateStatVisibility(prev.stats, index),
    }));
  };

  const handleUpdateSocial = (index: number, value: string) => {
    setOwnerData((prev) => ({
      ...prev,
      socials: ownerEditUtils.updateSocialLink(prev.socials, index, value),
    }));
  };

  const handleSave = async () => {
    if (!address) {
      enqueueSnackbar("Invalid address", { variant: "error" });
      return;
    }

    if (!validateBeforeSave(ownerData)) {
      return;
    }

    try {
      const result = await saveOwnerData(
        ownerData,
        originalOwnerData,
        files,
        address!
      );

      if (result.success) {
        exitEdit();
        setOriginalOwnerData(ownerData);
        resetFiles();
      } else {
        setOwnerData(originalOwnerData);
        result.errors.forEach((error) => {
          enqueueSnackbar(error, { variant: "error" });
        });
      }
    } catch (error) {
      console.error("Error saving owner data:", error);
      enqueueSnackbar("Unexpected error occurred", { variant: "error" });
      setOwnerData(originalOwnerData);
    }
  };

  const handleCancel = () => {
    setOwnerData(originalOwnerData);
    resetFiles();
    exitEdit();
  };

  if (isLoading) {
    return (
      <div className="flex flex-col h-screen">
        <LoadingStatus status="loading" text={["Loading..."]} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col h-screen justify-center items-center">
        <div className="text-red-500 text-center">
          <p>Error loading owner data</p>
          <p className="text-sm">{error}</p>
        </div>
      </div>
    );
  }

  if (!address) {
    return (
      <div className="flex flex-col h-screen justify-center items-center">
        <div className="text-red-500 text-center">
          <p>Invalid address</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <OwnerModals
        modalState={modalState}
        ownerData={ownerData}
        address={address!}
        onUpdateAvatar={handleUpdateAvatar}
        onUpdateBackground={handleUpdateBackground}
        onCloseAvatarModal={() => closeModal("showAvatarModal")}
        onCloseBackgroundModal={() => closeModal("showBackgroundModal")}
        onCloseReportModal={() => closeModal("showReportModal")}
      />

      <div className={`w-full relative ${className || ""}`}>
        {!viewState.isEditView && viewState.showOwnerView && (
          <OwnerView
            isOwnerView={viewState.isOwnerView}
            handleViewToggle={toggleView}
          />
        )}

        {viewState.isEditView && viewState.showOwnerView && (
          <EditView
            className="fixed top-[90px] left-[50%] translate-x-[-50%] z-[1] bg-black"
            handleSave={handleSave}
            handleCancel={handleCancel}
            isChange={hasChanges}
          />
        )}

        <OwnerHeader
          ownerData={ownerData}
          viewState={viewState}
          address={address!}
          walletAddress={walletAddress}
          onUpdateOwnerData={handleUpdateOwnerData}
          onUpdateBackground={handleUpdateBackground}
          onUpdateAvatar={handleUpdateAvatar}
          onRemoveAvatar={handleRemoveAvatar}
          onShowEdit={showEdit}
          onShowBackgroundModal={() => openModal("showBackgroundModal")}
          onShowAvatarModal={() => openModal("showAvatarModal")}
          onShowReportModal={() => openModal("showReportModal")}
        />

        <div className="px-[30px] pt-[193px]">
          <OwnerStatsComponent
            ownerData={ownerData}
            viewState={viewState}
            stats={stats}
            onUpdateStats={handleUpdateStats}
          />

          {/* ownerDatas?.collections && (
            <OwnerCollection collectionData={ownerDatas.collections} />
          ) */}

          {isEditView && (
            <OwnerSections
              ownerData={ownerData}
              viewState={viewState}
              onUpdateInfo={handleUpdateInfo}
              onUpdateSocial={handleUpdateSocial}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default OwnerEditView;
