import { motion, AnimatePresence } from 'framer-motion';
import * as React from 'react';
import { useEffect } from 'react';

interface MotionModalProps {
    isOpen: boolean;
    children: React.ReactNode;
    className?: string;
}

export default function MotionModal({ isOpen, children, className = '' }: MotionModalProps) {
    useEffect(() => {
        if (isOpen) {
            const scrollY = window.scrollY;
            
            document.body.style.overflow = 'hidden';
            document.body.style.position = 'fixed';
            document.body.style.top = `-${scrollY}px`;
            document.body.style.width = '100%';
        } else {
            const scrollY = document.body.style.top;
            document.body.style.overflow = '';
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.width = '';
            
            if (scrollY) {
                window.scrollTo(0, parseInt(scrollY || '0') * -1);
            }
        }

        return () => {
            if (isOpen) {
                document.body.style.overflow = '';
                document.body.style.position = '';
                document.body.style.top = '';
                document.body.style.width = '';
            }
        };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 1, y: '100%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    exit={{ opacity: 1, y: '100%' }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    className={`fixed z-[10] bottom-0 w-full max-w-[430px] ${className}`}
                >
                    {children}
                </motion.div>
            )}
        </AnimatePresence>
    );
}