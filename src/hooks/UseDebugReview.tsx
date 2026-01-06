import { useDebugValue, useEffect, useState } from 'react'

// Purpose: Display custom labels in React DevTools for custom hooks.
// When to use:
// -Primarily for debugging and improving developer experience.
// -Example: showing state value inside a custom hook in DevTools.
export const UseDebugReview = () => {
    const [isOnline, setIsOnline] = useState(
        navigator.onLine
    );

    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener("online", handleOnline);
        window.addEventListener("offline", handleOffline);

        return () => {
            window.removeEventListener("online", handleOnline);
            window.removeEventListener("offline", handleOffline);
        };
    }, []);

    useDebugValue(isOnline ? "Online" : "Offline ");

    return isOnline;
}
