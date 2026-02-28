import { Link, useNavigate } from "react-router";
import ProfileCard from "../components/ProfileCard"
import { useAuth } from "../contexts/authContext"
import { useUser } from "../contexts/userContext";
import { useOrder } from "../contexts/orderContext";
import { useState } from "react";

const Profile = () => {
    const { logout, user } = useAuth();
    const { deleteUser, updateUsername } = useUser();
    const { getUserOrders } = useOrder();
    const [nameInputToggle, setNameInputToggle] = useState(false);

    const navigate = useNavigate();

    const handleDelete = async(id) =>{
        await deleteUser(id)
       navigate('/')

    }

    const handleOrders = async(id) =>{
        await getUserOrders(id)
        navigate('/myOrders')
    };
 
    const handleNameChange = async(e) =>{
        e.preventDefault()

        const {newName} = e.target;


        updateUsername(user?._id, newName.value)
        setNameInputToggle(false)
    } 
    
    return(
        <div className="min-h-screen bg-gray-50 p-8 flex justify-center items-center">

            <ProfileCard />

            <div className="w-full max-w-md flex flex-col gap-5">

                {user?.role === 'admin' &&
                    <Link 
                        to="/admin" 
                        className="px-6 py-3 border border-black text-black text-sm font-medium hover:bg-black hover:text-white transition duration-200 text-center"
                    >
                        Admin Panel
                    </Link>
                }

                {nameInputToggle ?
                    <form 
                        onSubmit={handleNameChange} 
                        className="flex flex-col gap-4"
                    >
                        <input
                            name="newName"
                            type="text"
                            placeholder="Enter new username"
                            required
                            className="w-full px-4 py-3 border border-gray-300 bg-white text-sm focus:outline-none focus:ring-1 focus:ring-black transition"
                        />

                        <div className="flex gap-3">
                            <button 
                                type="submit"
                                className="flex-1 py-3 border border-black text-black text-sm font-medium hover:bg-black hover:text-white transition duration-200"
                            >
                                Save
                            </button>

                            <button
                                type="button"
                                onClick={() => setNameInputToggle(false)}
                                className="flex-1 py-3 border border-gray-300 text-gray-600 text-sm font-medium hover:bg-gray-100 transition duration-200"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                    :
                    <button
                        className="px-6 py-3 border border-black text-black text-sm font-medium hover:bg-black hover:text-white transition duration-200 text-center"
                        onClick={() => setNameInputToggle(true)}
                    >
                        Change Name
                    </button>
                }
                

                <Link 
                    to="/addressChange" 
                    className="px-6 py-3 border border-black text-black text-sm font-medium hover:bg-black hover:text-white transition duration-200 text-center cursor-default"
                >
                    Change Address
                </Link>

                <button
                    onClick={()=> handleOrders(user?._id)}
                    className="px-6 py-3 border border-black text-black text-sm font-medium hover:bg-black hover:text-white transition duration-200 text-center"
                >
                    My Orders
                </button>

                <button
                    onClick={()=> handleDelete(user?._id)}
                    className="px-6 py-3 border border-red-500 text-red-500 text-sm font-medium hover:bg-red-500 hover:text-white transition duration-200"
                >
                    Delete
                </button>

                <button 
                    onClick={logout}
                    className="px-6 py-3 border border-red-500 text-red-500 text-sm font-medium hover:bg-red-500 hover:text-white transition duration-200"
                >
                    Logout
                </button>

            </div>

        </div>
    )
}

export default Profile