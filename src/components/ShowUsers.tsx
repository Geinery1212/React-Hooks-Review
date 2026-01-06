import React, { useEffect, useState } from "react";

export interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

interface ShowUsersProps {
    handler: () => Promise<Post[]>;
}

const ShowUsers: React.FC<ShowUsersProps> = ({ handler }) => {
    const [users, setUsers] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await handler();
                setUsers(data);
            } catch (err) {
                setError("Failed to fetch users.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [handler]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <ul>
            {users.map((u) => (
                <li key={u.id}>
                    {u.title} (User: {u.userId})
                </li>
            ))}
        </ul>
    );
};

export default ShowUsers;