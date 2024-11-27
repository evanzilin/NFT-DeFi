import { motion, AnimatePresence } from 'framer-motion';
import * as React from 'react';

interface MotionModalProps {
    isOpen: boolean;
    children: React.ReactNode;
    className?: string;
}

export default function MotionModal({ isOpen, children, className = '' }: MotionModalProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 1, y: -134 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -134 }}
                    transition={{ duration: 1 }}
                    className={`absolute z-[10] top-0 left-0 w-full ${className}`}
                >
                    {children}
                </motion.div>
            )}
        </AnimatePresence>
    );
}