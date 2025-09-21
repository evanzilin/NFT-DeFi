import React from "react";
import ContractCard from "@/components/atomics/contract-card";
import { GetgemsIcon } from "@/components/atomics/getgems-icon";
import { linkify } from "@/components/utils/linkify";
import { formatUTCDate } from "@/utils/common";
import { useNavigate } from "react-router-dom";
import { CollectionStats } from "@/types/collection";

interface InfoSectionProps {
  stats: CollectionStats;
  collection: string;
}
const InfoSection = ({ stats, collection }: InfoSectionProps) => {
  const navigate = useNavigate();

  return (
    <section className="px-[30px]">
      {stats.mint_time_limit !== 0 && (
        <div className="flex flex-col items-center justify-center">
          <span className="text-[20px] text-red-500">!TIME LIMIT:</span>
          <span className="text-[20px]">
            {formatUTCDate(stats.mint_time_limit)}
          </span>
        </div>
      )}

      <ContractCard
        className="w-full pt-[10px] pb-[10px]"
        length={8}
        text="CONTRACT"
        address={stats.contract_address}
        onClick={() => {
          window.open(
            `https://tonviewer.com/${stats.contract_address}`,
            "_blank"
          );
        }}
      />
      <ContractCard
        className="w-full py-[10px]"
        length={8}
        text="OWNER"
        address={stats.owner_address}
        onClick={() => {
          navigate(`/owner/${stats.owner_address}`);
        }}
      />

      <div className="flex flex-col">
        <span className="text-[24px]">DESCRIPTION:</span>
        <p className="font-spline-sans-mono text-[13px] text-[#757575]  break-words whitespace-pre-wrap">
          {linkify(stats.description)}
        </p>
      </div>
      <div className="pt-[20px] pb-[23px] flex pr-[1px] gap-[10px] items-center">
        <GetgemsIcon className="w-[24px] h-[24px]" />
        <a
          href={`https://getgems.io/collection/${collection}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[18px] underline"
        >
          WATCH ON GETGEMS
        </a>
      </div>
    </section>
  );
};

export default InfoSection;
