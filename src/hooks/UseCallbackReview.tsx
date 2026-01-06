
import { useCallback } from "react";
import ShowUsers, { type Post } from "../components/ShowUsers";

// Purpose: Memoize functions to prevent unnecessary re-creation.
// When to use:
// -When passing callbacks to child components that depend on reference equality.
// -Example: optimizing child renders with React.memo.
export const UseCallbackReview = () => {
    const getPosts = useCallback(async (): Promise<Post[]> => {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!res.ok) throw new Error("Network response was not ok");
        const data: Post[] = await res.json();
        return data;
    }, []);

    return (
        <div className="container min-w-screen min-h-screen flex items-center justify-center p-3">
            <ShowUsers handler={getPosts} />
        </div>
    );
};