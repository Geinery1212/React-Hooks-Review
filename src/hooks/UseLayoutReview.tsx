import { useLayoutEffect, useRef, useState } from "react";

// useLayoutEffect
// Purpose: Similar to useEffect but runs synchronously after DOM mutations.
// When to use:
// -When you need to measure or manipulate the DOM before the browser paints.
// -Example: animations, measuring layout, scroll positions.

export const UseLayoutReview = () => {
    const boxRef = useRef<HTMLDivElement | null>(null);
    const [width, setWidth] = useState(0);

    useLayoutEffect(() => {
        if (boxRef.current) {
            setWidth(boxRef.current.getBoundingClientRect().width);
        }
    }, []);

    return (
        <div className="container min-h-screen min-w-screen bg-amber-50 p-5">
            <div
                ref={boxRef}
                className="w-1/2 bg-sky-400 p-6 font-semibold flex flex-col items-center justify-center"
            >
                <p className="text-2xl">Box</p>
            </div>
            <p>Box width: {width}px</p>
        </div>
    );
}
