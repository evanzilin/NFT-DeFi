import * as React from "react";
import { useEffect, useState } from "react";
import { getFileStorageUrl, getFileStorageUrlSync } from "@/utils/storage"; // 🔹 импорт функции

interface DailyNewsCardType {
  className: string;
  title: string;
  description: string;
  image: string;
}

export default function DailyNewsCard({
  title,
  description,
  image,
  className,
}: DailyNewsCardType) {
  const [resolvedImage, setResolvedImage] = useState(image);

  useEffect(() => {
    const checkImage = async () => {
      console.log(`[DailyNewsCard] Checking image for "${title}":`, image);
      try {
        const validUrl = await getFileStorageUrlSync(image);
        console.log(`[DailyNewsCard] Result for "${title}":`, validUrl);
        setResolvedImage(validUrl);
      } catch (err) {
        console.error(
          `[DailyNewsCard] Error resolving image for "${title}"`,
          err
        );
        setResolvedImage(image); // fallback
      }
    };
    if (image) {
      checkImage();
    }
  }, [image, title]);

  return (
    <div className={className}>
      <div className="w-full aspect-square">
        <img src={resolvedImage} alt={title} />
      </div>
      <h1 className="font-silkscreen pt-[10px] text-[14px] text-white">
        {title}
      </h1>
      <p className="pt-[20px] font-spline-sans-mono text-[10px] text-[#757575] whitespace-pre-wrap">
        {description}
      </p>
    </div>
  );
}
