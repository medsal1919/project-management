import { usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";

export default function FlashMessage() {
    const [visible, setVisible] = useState(false);
    const [currentMessage, setCurrentMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);
    const { flash } = usePage().props as any;

    useEffect(() => {
        if (flash?.success) {
            setCurrentMessage({ type: 'success', text: flash.success });
            setVisible(true);
            const timer = setTimeout(() => setVisible(false), 3000);
            return () => clearTimeout(timer);
        }
        if (flash?.error) {
            setCurrentMessage({ type: 'error', text: flash.error });
            setVisible(true);
            const timer = setTimeout(() => setVisible(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    if (!currentMessage || !visible) return null;

    return (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${
            currentMessage.type === 'success' 
                ? 'bg-green-50 border-green-200 text-green-800' 
                : 'bg-red-50 border-red-200 text-red-800'
        }`}>
            <div className={`flex items-center justify-center w-6 h-6 rounded-full ${
                currentMessage.type === 'success' ? 'bg-green-200' : 'bg-red-200'
            }`}>
                {currentMessage.type === 'success' ? (
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                ) : (
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                )}
            </div>
            <span>{currentMessage.text}</span>
            <button onClick={() => setVisible(false)} className="ml-2 opacity-50 hover:opacity-100 transition-opacity">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
    );
}