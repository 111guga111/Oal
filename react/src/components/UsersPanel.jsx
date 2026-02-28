import { useNavigate } from "react-router";
import { useUser } from "../contexts/userContext"
import { useEffect, useState } from "react";

const UsersPanel = () => {
    const { getUsers, users, totalDocuments } = useUser();
    const navigate = useNavigate();

    const [page, setPage] = useState(1);
    const limit = 5;
    
    const totalPages = totalDocuments ? Math.ceil(totalDocuments / limit) : 1;

    const handleEditUser = (userId) => {
        navigate(`/users/profile/${userId}`)
    };

    useEffect(() => {
        getUsers(page, limit);
    }, [page]);

    return (
        <div className="w-full max-w-7xl mx-auto bg-white border border-gray-200 shadow-sm p-10 flex flex-col gap-8">

            <h2 className="text-2xl font-semibold text-gray-900">
                Users
            </h2>

            <ul className="divide-y divide-gray-200">
                {users?.map(user => (
                    <li 
                        key={user._id}
                        className="py-5 flex justify-between items-center gap-4 flex-wrap"
                    >
                        <span className="text-sm text-gray-700 truncate max-w-md">
                            {user.email}
                        </span>

                        <button
                            onClick={() => handleEditUser(user._id)}
                            className="px-5 py-2 border border-black text-black text-sm font-medium hover:bg-black hover:text-white transition duration-200"
                        >
                            View Details
                        </button>
                    </li>
                ))}
            </ul>

            <div className="flex items-center justify-center gap-10 text-sm pt-4 border-t border-gray-200">

                <button
                    onClick={() => setPage(p => Math.max(p - 1, 1))}
                    disabled={page === 1}
                    className="px-4 py-2 border border-gray-300 hover:bg-gray-100 disabled:opacity-40 transition"
                >
                    Previous
                </button>

                <span className="text-gray-600">
                    Page {page} / {totalPages}
                </span>

                <button
                    onClick={() => setPage(p => p + 1)}
                    disabled={page >= totalPages}
                    className="px-4 py-2 border border-gray-300 hover:bg-gray-100 disabled:opacity-40 transition"
                >
                    Next
                </button>

            </div>

        </div>
    )
};

export default UsersPanel;