import { useState, useCallback } from 'react';

// Add type declaration for Telegram
declare global {
    interface Window {
        Telegram?: {
            Login: {
                auth: (
                    options: {
                        bot_id: string | undefined;
                        request_access: boolean;
                        embed: boolean;
                    },
                    callback: (data: any) => void
                ) => void;
            };
        };
    }
}

export function useTelegram() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const login = useCallback(() => {
        if (!window.Telegram) {
            console.error('Telegram SDK not loaded');
            return;
        }

        window.Telegram.Login.auth(
            {
                bot_id: process.env.REACT_APP_TELEGRAM_BOT_TOKEN,
                request_access: true,
                embed: false
            },
            (data) => {
                if (data) {
                    setIsAuthenticated(true);
                    // Store user data or token as needed
                }
            }
        );
    }, []);

    const logout = useCallback(() => {
        setIsAuthenticated(false);
        // Clear any stored Telegram credentials
        // You might want to call your backend to invalidate the session
    }, []);

    return { isAuthenticated, login, logout };
}