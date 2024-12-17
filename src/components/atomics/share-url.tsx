import React from 'react';
import { useState } from 'react';
import { generateMiniAppCustomUrl } from "@/utils/telegram";
import ShareButton from "@/components/atomics/share-button";

interface ShareUrlProps {
  className?: string;
  walletAddress?: string | null;
  path: string;
  buttonColor?: string;
  disabled?: boolean;
}

export default function ShareUrl({ 
  className = '', 
  walletAddress, 
  path,
  buttonColor = '#0099FE',
  disabled = false
}: ShareUrlProps) {
  const [showCopied, setShowCopied] = useState(false);

  const handleShare = () => {
    if (!walletAddress) return;
    
    const param = generateMiniAppCustomUrl(path, walletAddress);
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    console.log(param);

    if (window.Telegram?.WebApp) {
      if (isIOS) {
        window.Telegram.WebApp.switchInlineQuery(param, ['users', 'groups', 'channels']);
      } else {
        navigator.clipboard.writeText(param)
          .then(() => {
            setShowCopied(true);
            setTimeout(() => {
              setShowCopied(false);
            }, 1000);
          })
          .catch(err => {
            console.error('Failed to copy:', err);
          });
      }
    } else {
      const telegramShareUrl = `https://t.me/share/url?url=${encodeURIComponent(param)}`;
      window.open(telegramShareUrl, '_blank');
    }
  };

  return (
    <div className={className}>
        <div className="relative">
            {showCopied && (
                <div className="absolute top-[-52px] right-[-20px] z-[12] text-white bg-black px-2 py-1 rounded text-sm">
                Copied!
                </div>
            )}
     
            <ShareButton
                color={buttonColor}
                onClick={handleShare}
            />
        </div>
    </div>
  );
}