import { useMemo, useState } from 'react'

// Purpose: Memoize computed values to avoid expensive recalculations.
// When to use:
// 	-When a value depends on props/state and calculation is heavy.
//  -Example: filtering a large list, complex math calculations.
export const UseMemoReview = () => {
    const [count, setCount] = useState(0);
    const [flag, setFlag] = useState(false);

    // Memoize the computed value until the flag changes
    const doubledCount = useMemo(() => {
        console.log("Computing...");
        return count * 2;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [flag]);

    return (
        <div className='container bg-amber-50 min-h-screen min-w-screen flex flex-col items-center justify-center'>
            <p className='text-black font-bold'>Count: {count}</p>
            <p className='text-black'>Doubled (memoized): {doubledCount}</p>
            <div className='flex flex-col gap-1 mt-3'>
                <button onClick={() => setCount(count + 1)}>Increment</button>
                <button onClick={() => setFlag(!flag)}>Toggle flag</button>
            </div>
        </div>
    );
}
