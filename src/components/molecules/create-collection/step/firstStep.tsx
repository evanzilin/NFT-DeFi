import * as React from "react";
import Direction from "@/components/atomics/direction";
import StepLoad from "@/components/atomics/step-load";
import UploadButton from "@/components/atomics/upload-button";
import Button from "@/components/atomics/button";
import { uploadButtonData } from "@/data/upload-button";
import FirstStepHelp from "@/components/atomics/first-step-help";
import { useNavigate } from "react-router-dom";
import { BACKEND_URL } from "@/config";
import { useCollection } from '@/context/CollectionContext';
import MotionModal from "@/components/atomics/motion-modal";
import { IoCheckmarkSharp } from "react-icons/io5";
import { toast } from 'react-toastify';

export default function CreateCollectionFirstStep() {
    const navigate = useNavigate();    
    const { ipfsUrls, setIpfsUrls } = useCollection();

    const [uploadedFiles, setUploadedFiles] = React.useState({
        cover: null,
        icon: null,
        nft: null
    });
 
    const isAllUploaded = Object.values(uploadedFiles).every(value => value);

    const [showHelp, setShowHelp] = React.useState(false);

    const [ipfsUrl, setIpfsUrl] = React.useState(ipfsUrls || {
        cover: null,
        icon: null,
        nft: null
    });

    const [isLoading, setIsLoading] = React.useState(false);
    const [isUploaded, setIsUploaded] = React.useState(false);

    const handleFileUpload = (file: File, type: string) => {
        setUploadedFiles(prev => ({
            ...prev,
            [type.toLowerCase()]: file
        }));
    };

      const fileBackendLoad = async () => {
        setIsLoading(true);
        setIsUploaded(false);
        
        try {
            const newIpfsUrls = { cover: null, icon: null, nft: null };
            for (const [type, file] of Object.entries(uploadedFiles)) {
                if (!file) continue;

                if (type !== Object.keys(uploadedFiles)[0]) {
                    await new Promise(resolve => setTimeout(resolve, 1000));
                }

                alert(`Uploading ${type} file...`);

                const formData = new FormData();
                formData.append("file", file);

                const uploadWithRetry = async (retries = 3) => {
                    for (let i = 0; i < retries; i++) {
                        try {
                            const response = await fetch(`${BACKEND_URL}files/loadphoto`, {
                                method: "POST",
                                body: formData,
                                signal: AbortSignal.timeout(30000),
                            });

                            if (!response.ok) {
                                throw new Error(`HTTP error! status: ${response.status}`);
                            }

                            const result = await response.json();
                            return result;
                        } catch (error) {
                            if (i === retries - 1) throw error;
                            await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, i)));
                        }
                    }
                };

                try {
                    const result = await uploadWithRetry();
                    newIpfsUrls[type] = result.url;
                    setIpfsUrl(prev => ({
                        ...prev,
                        [type]: result.url
                    }));
                    toast.success(`Successfully uploaded ${type} file!`);
                } catch (error) {
                    console.error(`Error uploading ${type} file:`, error);
                    alert(`Failed to upload ${type} file. Please try again.`);
                    throw new Error(`Failed to upload ${type} file`);
                }
            }
            
            setIpfsUrls(newIpfsUrls);
            setIsUploaded(true);
            alert('All files uploaded successfully!');
        } catch (error) {
            console.error("Error uploading files:", error);
            toast.error('Failed to upload all files. Please try again.');
            setIsUploaded(false);
            setIsLoading(false);
            return;
        }
        
        setIsLoading(false);
    };


    return (
        <div className="w-full flex flex-col justify-center items-center pt-[20px] pl-[30px] pr-[30px] pb-[70px] relative">    
            <MotionModal isOpen={showHelp}>
                <FirstStepHelp 
                    className="w-full bg-black"
                    onClose={() => setShowHelp(false)} 
                    onOk={() => setShowHelp(false)}
                /> 
            </MotionModal>
            <header className="flex flex-col justify-center text-[32px] text-center">
                <div className="relative">
                    <span>STEP_1</span>
                    <div 
                        className="absolute top-[50%] left-[calc(50%+85px)] translate-x-[-50%] translate-y-[-50%] text-[#0099FE] hover:cursor-pointer hover:scale-105 transition-transform duration-300 ease-in-out"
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
                        className={`w-full ${isLoading ? 'pointer-events-none' : ''}`}
                        maxResolution={{width: item.maxResolution.width, height: item.maxResolution.height}}
                        maxFileSize= {item.maxFileSize}
                        text={item.text}
                        onUpload={(file) => handleFileUpload(file, item.text)}
                        onRemove={() => setUploadedFiles(prev => ({
                            ...prev,
                            [item.text.toLowerCase()]: null
                        }))}
                    />
                ))}
            </div>
           <Button 
                className={`${isAllUploaded && !isLoading && !isUploaded ? 'hover:scale-105 transition-transform duration-300 ease-in-out': ''}  'w-[64%] mt-[20px] mb-[20px] text-[24px]`} 
                image={isAllUploaded ? "/assets/button.svg" : "/assets/disable-button.svg"}     
                text={isLoading ? "LOADING" : isUploaded ? "LOADED!" : "LOAD DATA"}
                onClick={fileBackendLoad}
                disabled={!isAllUploaded || isLoading || isUploaded}
                isLoading={isLoading}/>
                
            <div className="flex flex-col justify-center mb-[14px] space-y-4">
                {['cover', 'icon', 'nft'].map((type) => (
                    <div key={type} className={`flex flex-col justify-center items-center text-center ${isUploaded ? 'text-white' : 'text-[#484848]'}`}>
                        <div className="w-full relative text-[24px] uppercase">
                            {type} url
                            {ipfsUrl[type] && <IoCheckmarkSharp className="absolute top-[50%] left-[32px] translate-y-[-50%] text-green-500 text-[24px]" />}
                        </div>
                        <div className={`text-[16px] font-spline-sans-mono transition-all duration-300`}>
                            {ipfsUrl[type] ? ipfsUrl[type].slice(0, 28) + '...' : 'N/A'}
                        </div>
                    </div>
                ))}
            </div>
            <StepLoad currentIndex={0} totalIndex={3} />
            <div 
                className="w-full relative flex justify-center items-center mt-[14px]"
            >
               <span 
                 className={`text-[${Object.values(ipfsUrls).some(url => url !== null) ? '#0099FE' : '#484848'}]  text-[32px]`}
                 onClick={() => Object.values(ipfsUrls).some(url => url !== null) && navigate('/collection/create/2')}
                > 
                    NEXT 
                </span>
               <div 
               className="absolute top-[50%] right-[60px] translate-y-[-50%] w-[17px] h-[29px] text-[#0099FE]"
               onClick={() => Object.values(ipfsUrls).some(url => url !== null) && navigate('/collection/create/2')}
               >
                    <Direction 
                        className="w-full h-full"
                        color={Object.values(ipfsUrls).some(url => url !== null) ? "#0099FE" : "#484848"} />
                </div>
            </div>
        </div>
    )
} 

