import { useEffect, useState } from 'react'
// Purpose: Handle side effects (e.g., data fetching, subscriptions, manually updating DOM).
// When to use:
// -After component renders or when specific dependencies change.
// -Example: fetching API data on mount, setting up event listeners, updating document title.
export const UseEffectReview = () => {
    const [status, setStatus] = useState(false);
    useEffect(() => {
        if (status) {
            alert('User 1000000 congrats!!!');
        }
    }, [status]);
    useEffect(() => {
        return () => {
            alert('bye');
        };
    }, [])
    const register = () => {
        setStatus(true);
    }
    return (
        <div className='min-h-screen min-w-screen bg-gray-10 flex items-center justify-center p-6'>
            <div>
                <h3 className='text-3xl text-white'>This is your status: {status.toString()}</h3>

                <div className='pt-5'>
                    <button onClick={register}>Register</button>
                </div>
            </div>
        </div>
    )
}
