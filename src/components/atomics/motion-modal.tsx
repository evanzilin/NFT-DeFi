import { motion, AnimatePresence } from 'framer-motion';
import * as React from 'react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';

interface MotionModalProps {
    isOpen: boolean;
    children: React.ReactNode;
    className?: string;
}

export default function MotionModal({ isOpen, children, className = '' }: MotionModalProps) {
    useEffect(() => {
        if (isOpen) {
            const scrollY = window.scrollY;
            document.body.setAttribute('data-scroll-position', scrollY.toString());
            
            document.body.style.overflow = 'hidden';
            document.body.style.position = 'fixed';
            document.body.style.top = `-${scrollY}px`;
            document.body.style.width = '100%';
            
            const rootElement = document.getElementById('root');
            if (rootElement) {
                const childElements = Array.from(rootElement.children);
                childElements.forEach((child) => {
                    if (child instanceof HTMLElement) {
                        const computedStyle = window.getComputedStyle(child);
                        if (computedStyle.position !== 'fixed') {
                            child.style.filter = 'blur(4px)';
                            child.style.transition = 'filter 0.3s ease-in-out';
                        }
                    }
                });
            }

        } else {
            const scrollY = document.body.getAttribute('data-scroll-position');
            
            document.body.style.overflow = '';
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.width = '';
            document.body.removeAttribute('data-scroll-position');
            
            const rootElement = document.getElementById('root');
            if (rootElement) {
                const childElements = Array.from(rootElement.children);
                childElements.forEach((child) => {
                    if (child instanceof HTMLElement) {
                        child.style.filter = '';
                        child.style.transition = '';
                    }
                });
            }
            
            if (scrollY) {
                window.scrollTo(0, parseInt(scrollY));
            }
        }

        return () => {
            if (isOpen) {
                const scrollY = document.body.getAttribute('data-scroll-position');
                
                document.body.style.overflow = '';
                document.body.style.position = '';
                document.body.style.top = '';
                document.body.style.width = '';
                document.body.removeAttribute('data-scroll-position');
                
                // Remove blur from all direct children of root
                const rootElement = document.getElementById('root');
                if (rootElement) {
                    const childElements = Array.from(rootElement.children);
                    childElements.forEach((child) => {
                        if (child instanceof HTMLElement) {
                            child.style.filter = '';
                            child.style.transition = '';
                        }
                    });
                }
                
                if (scrollY) {
                    window.scrollTo(0, parseInt(scrollY));
                }
            }
        };
    }, [isOpen]);

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop overlay */}
                    {/* <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 bg-black bg-opacity-50 z-[9998]"
                    /> */}
                    
                    {/* Modal content */}
                    <motion.div
                        initial={{ opacity: 1, y: '100%' }}
                        animate={{ opacity: 1, y: '0%' }}
                        exit={{ opacity: 1, y: '100%' }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className={`fixed z-[9999] bottom-0 w-full max-w-[430px] ${className}`}
                    >
                        {children}
                    </motion.div>
                </>
            )}
        </AnimatePresence>,
        document.body
    );
}