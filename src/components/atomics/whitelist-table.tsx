import * as React from "react";
import { WhitelistEntry } from "@/types/whitelist";
import TruncateAddress from "@/components/utils/truncateAddress";
import CheckIcon from "./check-icon";
import MinusButton from "./minus-button";

const WhitelistTable = ({
  whitelist,
  toggleSelect,
  showCheckbox,
  showRemove,
}: {
  whitelist: WhitelistEntry[];
  toggleSelect: (id: number) => void;
  showCheckbox?: boolean;
  showRemove?: boolean;
}) => {
  return (
    <div className="">
      {whitelist.map((entry) => (
        <div key={entry.id} className="flex items-center gap-2 px-1 text-[16px] font-spline-sans-mono py-[10px]">
          {showCheckbox && (
            <div
                className="relative w-[24px] h-[24px] cursor-pointer  bg-light-gray"
                onClick={() => toggleSelect(entry.id)}
              >
                {entry.selected && (
                  <CheckIcon
                    className="absolute left-[0px] top-[-7px] w-[40px] h-[28px]"
                    color={entry.selected ? "#FF0000" : ""}
                  />
                )}
            </div>
          )}
          <span className="text-gray-500 w-[60px]">{String(entry.id).padStart(6, '0')}</span>
       
          <TruncateAddress 
            address={entry.address} 
            className={`${entry.selected ? 'text-primary-blue' : ''} truncate flex-1`} 
          />
          {showRemove && (
            <MinusButton 
              className="text-primary-red text-[20px] font-bold hover:cursor-pointer" 
              color="#FF0000"
              />
          )}
        </div>
      ))}
    </div>
  );
}

export default WhitelistTable;
