import * as React from "react";
import Direction from "@/components/atomics/direction";
import StepLoad from "@/components/atomics/step-load";
import UploadButton from "@/components/atomics/upload-button";
import Button from "@/components/atomics/button";
import { uploadButtonData } from "@/data/upload-button";
import Help from "@/components/atomics/help";
import { useNavigate } from "react-router-dom";
export default function CreateCollectionFirstStep() {
    const navigate = useNavigate();
    
    const [uploadedFiles, setUploadedFiles] = React.useState({
        cover: false,
        icon: false,
        nft: false
    });

    const isAllUploaded = Object.values(uploadedFiles).every(value => value);

    const [showHelp, setShowHelp] = React.useState(false);

    return (
        <div className="w-full flex flex-col justify-center items-center pt-[20px] pl-[30px] pr-[30px] pb-[70px]">    
            <header className="flex flex-col justify-center text-[32px] text-center">
                <div className="relative">
                    <span>STEP_1</span>
                    <div 
                        className="absolute top-[50%] left-[calc(50%+85px)] translate-x-[-50%] translate-y-[-50%] text-[#0099FE] hover:cursor-pointer"
                        onClick={() => setShowHelp(true)}
                    >
                        <span>?</span>
                    </div>
                </div>
                <span> UPLOAD FILES</span>          
            </header> 
            <div className="w-full flex justify-center pt-[22px] gap-[20px]">
                {uploadButtonData.map((item, index) => (
                    <UploadButton 
                        key={index}
                        className="w-full"
                        maxResolution={{width: item.maxResolution.width, height: item.maxResolution.height}}
                        maxFileSize= {item.maxFileSize}
                        text={item.text}
                        onUpload={() => setUploadedFiles(prev => ({
                            ...prev,
                            [item.text.toLowerCase()]: true
                        }))}
                        onRemove={() => setUploadedFiles(prev => ({
                            ...prev,
                            [item.text.toLowerCase()]: false
                        }))}
                    />
                ))}
            </div>
           <Button 
                className="w-[64%] mt-[20px] mb-[20px] text-[24px]" 
                image={isAllUploaded ? "/assets/button.svg" : "/assets/disable-button.svg"}     
                text="LOAD DATA"
                onClick={() => {
                }}
                disabled={!isAllUploaded}/>
            <div className="flex flex-col justify-center mb-[14px]">
                <div className="flex flex-col justify-center text-center">
                    <span className="text-[#484848] text-[24px]">cover url</span>
                    <span className="text-[#484848] text-[16px] font-spline-sans-mono">N/A</span>
                </div>
                <div className="flex flex-col justify-center text-center">
                    <span className="text-[#484848] text-[24px]">PICTURE URL</span>
                    <span className="text-[#484848] text-[16px] font-spline-sans-mono">N/A</span>
                </div>
                <div className="flex flex-col justify-center text-center">
                    <span className="text-[#484848] text-[24px]">NFT URL</span>
                    <span className="text-[#484848] text-[16px] font-spline-sans-mono">N/A</span>
                </div>             
            </div>
            <StepLoad currentIndex={0} totalIndex={3} />
            <div 
                className="w-full relative flex justify-center items-center mt-[14px]"
            >
               <span className={`text-[${isAllUploaded ? '#0099FE' : '#484848'}] text-[32px]`}> NEXT </span>
               <div 
               className="absolute top-[50%] right-[60px]  translate-y-[-50%] w-[17px] h-[29px] text-[#0099FE]"
               onClick={() => isAllUploaded && navigate('/collection/create/2')}>
                    <Direction 
                        className="w-full h-full"
                        color={isAllUploaded ? "#0099FE" : "#484848"} />
                </div>
            </div>
        </div>
    )
} 

