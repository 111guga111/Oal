import { Link, useNavigate, useParams } from "react-router"
import { useUser } from "../contexts/userContext";
import { useState, useEffect } from "react";
import { useAuth } from "../contexts/authContext";

const UserProfile = () => {

    const [message, setMessage] = useState(null);

    const { id } = useParams();
    const { getUserById, updateRole, updateUsername, deleteUser } = useUser();
    
    const navigate = useNavigate();

    const { user } = useAuth();
    const [ targetUser, setTargetUser] = useState(null);
    const { email, location } = targetUser || {};
    const { country, city, street } = location || {};

    const [role, setRole] = useState("");
    const [username, setTargetUsername] = useState("");

    

    useEffect(() => {
        if (!id) return;

        const loadUser = async () => {
            const data = await getUserById(id);
            setTargetUser(data);
        };

        loadUser();
    }, [id]);

    useEffect(() => {
        if (targetUser) {
            setRole(targetUser.role || "user");
            setTargetUsername(targetUser.username || "");
        }
    }, [targetUser]);

    const handleRoleUpdate = async () => {
        if (!targetUser?._id) return;

        try {
            await updateRole(targetUser._id, role);

            setMessage({ type: "success", text: "Updated successfully." });

        } catch (error) {
            setMessage({ type: "error", text: error.message});
        }
    };

    const handleNameUpdate = async () => {
        if (!targetUser?._id) return;

        try {
            await updateUsername(targetUser._id, username);

            setMessage({ type: "success", text: "Updated successfully." });

        } catch (err) {
            setMessage({ type: "error", text: err.message});
        }
    };

    const handleDelete = async () => {
        if (!targetUser?._id) return;

        try {
            const isSelfDelete = user?._id === targetUser._id;
            await deleteUser(targetUser._id);

            setMessage({ type: "success", text: "Updated successfully." });

            if (isSelfDelete) {
                navigate('/');
            } else {
                navigate('/admin');
            }

        } catch (err) {
            setMessage({ type: "error", text: err.message});
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8 flex justify-center">

            <div className="w-full max-w-4xl bg-white border border-gray-200 shadow-sm p-10 flex flex-col gap-10">

                <Link to="/admin" className="text-sm text-gray-500 hover:text-black transition self-start">
                    ← Back
                </Link>

                <h2 className="text-3xl font-semibold text-gray-900 text-center">
                    User Details
                </h2>

                <div className="border border-gray-200 p-6 flex flex-col gap-5">

                    <div className="flex flex-col gap-2">
                        <label className="text-sm text-gray-700 font-medium">Username</label>

                        <input
                            className="p-3 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black"
                            value={username}
                            onChange={(e) => setTargetUsername(e.target.value)}
                        />

                        <button
                            onClick={handleNameUpdate}
                            className="self-start mt-2 px-5 py-2 border border-black text-black text-sm font-medium hover:bg-black hover:text-white transition duration-200"
                        >
                            Save Username
                        </button>
                    </div>

                </div>

                <div className="border border-gray-200 p-6 flex flex-col gap-2 text-sm">

                    <h3 className="font-medium text-gray-900">Email</h3>
                    <p className="text-gray-600 break-all">{email || "Unknown"}</p>

                    <h3 className="font-medium text-gray-900 mt-4">Address</h3>
                    <p className="text-gray-500">Country: {country || "Unknown"}</p>
                    <p className="text-gray-500">City: {city || "Unknown"}</p>
                    <p className="text-gray-500">Street: {street || "Unknown"}</p>

                </div>

                <div className="border border-gray-200 p-6 flex flex-col gap-6">

                    <div className="flex flex-col gap-3">
                        <label className="text-sm text-gray-700 font-medium">Role</label>

                        <select
                            className="p-3 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black text-sm"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>

                        <button
                            onClick={handleRoleUpdate}
                            className="self-start px-5 py-2 border border-black text-black text-sm font-medium hover:bg-black hover:text-white transition duration-200"
                        >
                            Save Role
                        </button>
                    </div>

                    <button
                        onClick={handleDelete}
                        className="self-start px-5 py-2 border border-red-500 text-red-500 text-sm font-medium hover:bg-red-500 hover:text-white transition duration-200"
                    >
                        Delete User
                    </button>

                </div>
                
                {message && (
                    <div className={`p-2 rounded ${
                        message.type === "error" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
                    }`}>
                        {message.text}
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserProfile;