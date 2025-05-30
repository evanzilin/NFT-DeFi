
import React from "react";

export const videoPack = (isIOS: boolean, stats: any, setIsVideoLoaded: (isVideoLoaded: boolean) => void) => {
    if (isIOS) {
      return (
        <video
          className="w-full h-full object-contain"
          controls
          autoPlay
          playsInline
          muted
          loop
          poster={stats.nft_image_content}
          onLoadedData={() => setIsVideoLoaded(true)}
        >
          <source src={stats.nft_image_content} type="video/mp4" />
        </video>
      );
    } else {
      if (!stats.nft_image_content) return null;
      return (
        <video
          className="w-full h-full object-cover"
          controls
          autoPlay
          playsInline
          muted
          loop
          poster={stats.nft_image_content}
          onLoadedData={() => setIsVideoLoaded(true)}
        >
          <source src={stats.nft_image_content} type="video/mp4" />
        </video>
      );
    }
  };