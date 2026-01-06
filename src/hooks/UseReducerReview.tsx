import { useReducer } from "react";
	// Purpose: Manage complex state logic, especially when state depends on previous state.
	// When to use:
	// -Complex state updates with multiple sub-values.
	// -Example: form handling, shopping cart, toggling nested state.
type State = {
    count: number;
};

type Action =
    | { type: "increment" }
    | { type: "decrement" };

const initState: State = { count: 0 };

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case "increment":
            return { count: state.count + 1 };

        case "decrement":
            return { count: state.count - 1 };

        default:
            return state;
    }
}

export const UseReducerReview = () => {
    const [state, dispatch] = useReducer(reducer, initState);

    return (
        <div className="min-h-screen min-w-screen bg-gray-100 flex items-center justify-center p-6">
            <div>
                <h3 className="text-3xl text-black">Counter {state.count}</h3>

                <div className="flex items-center pt-2 justify-center gap-2">
                    <button
                        onClick={() => dispatch({ type: "increment" })}
                        className="px-4 py-2 bg-green-500 text-white rounded"
                    >
                        +
                    </button>

                    <button
                        onClick={() => dispatch({ type: "decrement" })}
                        className="px-4 py-2 bg-red-500 text-white rounded"
                    >
                        -
                    </button>
                </div>
            </div>
        </div>
    );
};