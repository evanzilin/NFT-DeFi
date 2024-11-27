import * as React from "react";
import SearchInput from "../../atomics/search-input";
import { HiOutlineBars2 } from "react-icons/hi2";
import { HiXMark } from "react-icons/hi2";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'
import { FaTelegramPlane } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaDiscord } from "react-icons/fa6";
import { useTonConnect } from "@/hooks/useTonConnect";
import { TonConnectButton, useTonConnectUI } from "@tonconnect/ui-react";
import TonWeb from 'tonweb';
import { useTelegram } from "@/hooks/useTelegram";
import { useSnackbar } from "notistack";

// Add type for wallet
interface Wallet {
    account: {
        address: string;
    };
    disconnect: () => Promise<void>;
}

// Add type for TelegramUser
interface TelegramUser {
    name?: string;
}

export default function Header() {
    const snackbar = useSnackbar();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const tonButtonRef = React.useRef<HTMLDivElement>(null);
    const {wallet} = useTonConnect() as { wallet: Wallet | null };
    const [tonConnectUI] = useTonConnectUI();

    // React.useEffect(() => {      // Added curly brace here
    //     if (wallet) {
    //         snackbar.enqueueSnackbar("Wallet connected successfully!", { variant: "success" });
    //     }
    // }, [wallet]);

    const { isAuthenticated, login: telegramLogin, logout: telegramLogout, user } = useTelegram() as {
        isAuthenticated: boolean;
        login: () => void;
        logout: () => void;
        user: TelegramUser | null;
    };

    const truncateAddress = (address: string): string => {
        if (!address) return '';
        try {
            // Convert raw address to user-friendly format
            const rawAddress = new TonWeb.utils.Address(address);
            const userFriendlyAddress = rawAddress.toString(true, true, true);
            return `${userFriendlyAddress.slice(0, 8)}...${userFriendlyAddress.slice(-4)}`;
        } catch (e) {
            return `${address.slice(0, 6)}...${address.slice(-4)}`;
        }
    };

    const handleConnectWallet = () => {
        tonButtonRef.current?.querySelector('button')?.click();
    };

    const handleDisconnect = async () => {
        try {
            if (tonConnectUI) {
                await tonConnectUI.disconnect(); // Call the disconnect method
                snackbar.enqueueSnackbar("Wallet disconnected !", {variant: "success"})
                console.log("Wallet disconnected successfully");
            } else {
                console.warn("TonConnectUI is not initialized");
            }
        } catch (error) {
            console.error("Failed to disconnect:", error);
        }
    };

    return (
        <>
            <header className='sticky z-[20] top-0 w-full flex items-center justify-between pt-[20px] pl-[10px] pr-[10px] pb-[10px] sm:p-[20px] gap-[7px] sm:gap-[10px] sl:gap-[20px] bg-black'>
                <img  
                    src="/logo.svg"
                    alt="logo" 
                    className='hover:cursor-pointer w-[51px] h-[51px]'
                />
                <SearchInput 
                    className='w-full'
                    placeholder='Search' 
                />
                <button 
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="z-20"
                >
                    {isMenuOpen ? (
                        <HiXMark className='text-[#4E4E4E] w-[51px] h-[31px] hover:cursor-pointer transition-all duration-300' />
                    ) : (
                        <HiOutlineBars2 className='text-[#4E4E4E] w-[51px] h-[31px] hover:cursor-pointer transition-all duration-300' />
                    )}
                </button>
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, x: '100%' }}
                            animate={{ opacity: 1, x: '0%' }}
                            exit={{ opacity: 0, x: '100%' }}
                            transition={{ duration: 0.3 }}
                            className="fixed top-0 right-0 h-screen w-full bg-black shadow-lg z-10"
                        >
                            <div className="absolute top-[20px] left-[10px] sm:left-[20px]">
                                <img  
                                    src="/logo.svg"
                                    alt="logo" 
                                    className='w-[51px] h-[51px]'
                                />
                            </div>
                          <div className='relative h-full'>
                            <div className="mt-[76px] border-[#1E1E1E] border-t-[1px] pt-[16px] pl-[20px] pr-[30px] sl:pl-[20px] flex flex-col gap-[20px]">
                                <div className='hover:cursor-pointer font-silkscreen text-[25px] sl:text-[30px]'>
                                    <span>HOME</span>
                                </div>
                                <div className='font-silkscreen text-[25px] sl:text-[30px] flex justify-between items-center gap-[15px]'>
                                    {wallet ? (
                                        <>
                                            <div className="flex items-center gap-[15px]">
                                                <img 
                                                    src="/assets/connected-wallet.svg" 
                                                    className="w-[33px] h-[30px]"
                                                />
                                                <span className="text-[#0099FE] text-[20px] font-spline-sans-mono">{typeof wallet === 'string' ? truncateAddress(wallet) : truncateAddress(wallet.account.address)}</span>
                                            </div>
                                            <div
                                                onClick={handleDisconnect}
                                                className="hover:cursor-pointer"
                                            >
                                                <img 
                                                    src="/assets/red-cancel.svg" 
                                                    className="w-[25px] h-[25px]"
                                                />
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <p>CONNECT WALLET</p>
                                            <div>
                                                <img 
                                                    src="/assets/connect-wallet.svg" 
                                                    className="w-[33px] h-[30px]"
                                                    onClick={handleConnectWallet}
                                                />
                                                <div ref={tonButtonRef} className="absolute opacity-0 pointer-events-none">
                                                    <TonConnectButton />
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                                <div className='hover:cursor-pointer font-silkscreen text-[25px] sl:text-[30px]'>
                                    <span>MY COLLECTIONS</span>
                                </div>
                                <div className='hover:cursor-pointer font-silkscreen text-[25px] sl:text-[30px]'>
                                    <span>CREATE COLLECTION</span>
                                </div>
                                <div className='font-silkscreen text-[25px] sl:text-[30px] flex justify-between items-center gap-[15px]'>
                                    {isAuthenticated ? (
                                        <>
                                            <div className="flex items-center gap-[15px]">
                                                <FaTelegramPlane 
                                                    className='text-[#0099FE] w-[25px] h-[25px]' 
                                                />
                                                <span className="text-[#0099FE] text-[20px] font-spline-sans-mono">
                                                    {user?.name || 'Connected'}
                                                </span>
                                            </div>
                                            <div className="hover:cursor-pointer">
                                                <FaTelegramPlane 
                                                    className='text-white w-[25px] h-[25px]' 
                                                />
                                            </div>
                                        </>
                                    ) : (
                                        <div className="w-full flex items-center justify-between">
                                            <p>VERIFY TELEGRAM</p>
                                            <FaTelegramPlane 
                                                className='text-white w-[25px] h-[25px]' 
                                            />
                                        </div>
                                    )}
                                </div>
                                <div className='hover:cursor-pointer font-silkscreen text-[25px] sl:text-[30px]'>
                                    <span>DOMAINS</span>
                                </div>
                                <div className='hover:cursor-pointer font-silkscreen text-[25px] sl:text-[30px]'>
                                    <span>SETTINGS</span>
                                </div>
                            </div>
                            <div className='absolute bottom-[120px] w-full flex items-center justify-center gap-[26px]'>
                                <FaTelegramPlane className='text-white w-[33px] h-[28px]' />
                                <FaXTwitter className='text-white w-[28px] h-[27px]' />
                                <FaDiscord className='text-white w-[39px] h-[28px]' />
                            </div>
                          </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>    
        </>
    )
}

