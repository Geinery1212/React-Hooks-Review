import { useRef } from "react";

	// Purpose: Persist values across renders without triggering re-renders; access DOM elements.
	// When to use:
	// -Storing mutable variables, DOM manipulation, or focus control.
	// -Example: input focus, animation references.
export const UseRefReview = () => {
    const text = useRef<HTMLInputElement | null>(null);

    const showText = () => {
        alert(text.current != null ? text.current.value : '');
    };

    return (
        <div className="bg-amber-50 min-h-screen min-w-screen flex justify-center items-center">
            <div className="flex gap-3 items-center">
                <input
                    type="text"
                    ref={text}
                    className="border border-b-indigo-800 bg-transparent text-black px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-red"
                />
                <button
                    onClick={showText}
                    className="px-4 py-2 bg-white text-white rounded"
                >
                    Mostrar texto
                </button>
            </div>
        </div>
    );
};