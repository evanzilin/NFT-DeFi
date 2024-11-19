import * as React from "react";
import ContractCard from "@/components/atomics/contract-card";
import Direction from "@/components/atomics/direction";
import OwnerView from "@/components/atomics/owner-view";
import { useNavigate } from "react-router-dom";
import OwnerAvatar from "@/components/molecules/owner/owner-avatar";
import StatCard from "@/components/atomics/stat-card";
import { ownerdata } from "@/data/owner";
import TextArea from "@/components/atomics/text-area";
import Social from "@/components/molecules/owner/social";


interface OwnerProps  {
  className?: string;
}

export default function Owner({ className }: OwnerProps) {
  const navigate = useNavigate();
  const [isOwnerView, setIsOwnerView] = React.useState(false);

  const handleViewToggle = React.useCallback(() => {
    setIsOwnerView(prev => !prev);
  }, []);

  return (
    <div className={`w-full relative ${className || ''}`}>
      <OwnerView 
        className="absolute top-0 left-[50%] translate-x-[-50%]"
        isOwnerView={isOwnerView}
        handleViewToggle={handleViewToggle}
      />
      <div className="relative w-full h-[180px]">
        <img src="/assets/owner-bg.png" alt="background" />
        <div className="w-full absolute left-[50%] translate-x-[-50%] translate-y-[-80px] flex flex-col items-center justify-center">
          <OwnerAvatar 
            className="w-[143px] rounded-full" 
            image="/assets/avatar.png" 
          />
          
          <div className="text-[32px]">
            <span>{ownerdata.name}</span>
          </div>
          <ContractCard 
            className="pt-[10px] pb-[10px]"  
            text="WALLET" 
            address="OGDREe1UU#78vR34m2gl232323IL3l" />
        </div>
      </div>

      <div className="px-[30px] pt-[193px]">
        <div className="flex justify-center gap-[10px] pt-[30px]">
          {ownerdata.stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        <div className="flex flex-col">
          <span className="text-[24px]">INFO:</span>
          <TextArea 
            className="h-[173px]"
            value={ownerdata.info}
            totalTextCount={100}
            onChange={() => {}}
          />
        </div>
        {/* <div className="pt-[20px] pb-[23px] flex pr-[1px] items-end justify-end">
          <div className="right-[10px] flex items-center justify-center gap-[10px]">
            <span className="text-[#0099FE] text-[24px]">MORE</span>
            <Direction color="#0099FE" className="w-[11px] h-[19px] rotate-[90deg]"/>
          </div>
        </div> */}
        <div className="flex flex-col gap-[20px] py-[30px]">
           {ownerdata.socials.map((social, index) => (
            <Social key={index} {...social} />
           ))}
        </div>
      </div>
    </div>
  );
} 