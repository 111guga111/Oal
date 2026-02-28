import { createContext, useContext, useState } from "react";
import { useAuth } from "./authContext";
import { useNavigate } from "react-router";




const UserContext = createContext()

export const useUser = () => useContext(UserContext)

export const UserProvider = ({children}) => {
    const [users, setUsers] = useState([])
    const { getToken } = useAuth()
    const [totalDocuments, setTotalDocuments] = useState(0)
    


    //(admin only)
    const getUsers = async (page = 1, limit = 20) => {
        try {

            const res = await fetch(`${import.meta.env.VITE_API_URL}/users/getUsers?page=${page}&limit=${limit}`,{
                    credentials: "include"
                }
            );


            if (!res.ok) {
                throw new Error("Failed to fetch users");
            }

            const data = await res.json();

            setUsers(data.users);
            setTotalDocuments(data.total)

        } catch (error) {
            console.error(error);
            throw error;
        }
    };

    //(admin only)
    const getUserById = async(id) => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/users/${id}`,{
                    credentials: "include"
                }
            );
            
            if (!res.ok) {
                throw new Error("Failed to fetch user");
            }

            const data = await res.json();
            
            return data

        } catch (error) {
            console.error(error);
            throw error;
        }
    };

    //(admin only)
    const updateRole = async(id, role) => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/users/role/${id}`,{
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify({ role }),
                }
            );

            if (!res.ok) {
                throw new Error("Failed to update role");
            }

            const data = await res.json();
            return data;

        } catch (error) {
            console.error(error);
            throw error;
        }
    };

    //(admin and account owner only)
    const updateUsername = async(id, username) => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/users/name/${id}`,{
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify({ username })
                }
            );

            if (!res.ok) {
                const error = await res.json();
                throw new Error(error.message);
            }

            await getToken()
            return await res.json();

        } catch (error) {
            console.error(error);
            throw error;
        }
    };

    //(account owner only)
    const updateLocation = async (locationData) => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/users/location`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify(locationData)
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message);
            };

            await getToken()
            return data;

        } catch (error) {
            console.error(error.message);
            throw error;
        }
    };

    //(admin and account owner only)
    const deleteUser = async (id) => {
        try {
            const res = await fetch(
                `${import.meta.env.VITE_API_URL}/users/${id}`,
                {
                    method: "DELETE",
                    credentials: "include"
                }
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message);
            }

            await getToken(); 

        } catch (error) {
            console.error(error);
            throw error;
        }
    };



    return(<>

        <UserContext.Provider value={{ getUsers, getUserById, updateRole, updateUsername, deleteUser, updateLocation, users, totalDocuments}}>
            {children}
        </UserContext.Provider>
    
    </>)
}

 