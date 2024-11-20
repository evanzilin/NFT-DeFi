import * as React from "react";
import { useState } from "react";
import Input from "@/components/atomics/Input";
import TextArea from "@/components/atomics/text-area";
import StepLoad from "@/components/atomics/step-load";
import Direction from "@/components/atomics/direction";
import MetaData from "@/components/atomics/meta-data";
import { useNavigate } from "react-router-dom";

export default function ThirdStep() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        collectionName: '',
        description: '',
        nftName: '',
        nftDescription: '',
        metadata: [{ key: '', value: '' }],
    });

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleAddPair = () => {
        setFormData(prev => ({
            ...prev,
            metadata: [...prev.metadata, { key: '', value: '' }]
        }));
    };

    const handleRemovePair = (index: number) => {
        if (formData.metadata.length === 1) {
            setFormData(prev => ({
                ...prev,
                metadata: [{ key: '', value: '' }]
            }));
            return;
        }
        setFormData(prev => ({
            ...prev,
            metadata: prev.metadata.filter((_, i) => i !== index)
        }));
    };

    const handleUpdatePair = (index: number, field: 'key' | 'value', value: string) => {
        setFormData(prev => {
            const newMetadata = [...prev.metadata];
            newMetadata[index][field] = value;
            return {
                ...prev,
                metadata: newMetadata
            };
        });
    };

    console.log(formData);

    return (
        <div className="flex flex-col justify-center items-center pt-[20px] pb-[70px]">
            <header className="flex flex-col justify-center text-[32px] text-center">
                <div className="relative">
                    <span>STEP_3</span>
                    <div className="absolute top-[50%] left-[calc(50%+85px)] translate-x-[-50%] translate-y-[-50%] text-[#0099FE] hover:cursor-pointer ">
                        <span>?</span>
                    </div>
                </div>
                <span>CUSTOMIZE</span>          
            </header>
            <div className="w-full flex flex-col gap-[20px] pt-[30px] pb-[22px] pl-[30px] pr-[30px]">
                <Input 
                    label="Collection Name" 
                    placeholder="Simple collection"
                    essential={true} 
                    type="text"
                    value={formData.collectionName}
                    onChange={(e) => handleChange('collectionName', e.target.value)}
                />
                <TextArea 
                    label="Description"
                    placeholder="Simple description"
                    essential={true}
                    totalTextCount={700}
                    value={formData.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                />
                <Input 
                    label="NFT Name" 
                    placeholder="Simple collection"
                    type="text"
                    value={formData.nftName}
                    onChange={(e) => handleChange('nftName', e.target.value)}
                />
                <TextArea 
                    label="NFT Description"
                    placeholder="Simple description"
                    totalTextCount={700}
                    value={formData.nftDescription}
                    onChange={(e) => handleChange('nftDescription', e.target.value)}
                />
                <MetaData 
                    label="Metadata"
                    pairs={formData.metadata}
                    onAddPair={handleAddPair}
                    onRemovePair={handleRemovePair}
                    onUpdatePair={handleUpdatePair}
                />
            </div>

            <StepLoad currentIndex={1} totalIndex={3} />
            <div className="w-full relative flex justify-center items-center mt-[14px]">
                <span className={`text-[32px] ${true ? 'text-[#0099FE]' : 'text-[#484848]'}`}> CREATE </span>
                <div className="absolute left-[60px] rotate-[180deg] text-[#0099FE] w-[17px] h-[29px]"
                 onClick={() => {navigate('/collection/create/2')}}>
                    <Direction 
                        className="w-full h-full"
                        color="#0099FE" />
                </div>
            </div>
        </div>
    )
}
