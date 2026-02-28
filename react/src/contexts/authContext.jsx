import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";




const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null)
    const navigate = useNavigate()

    useEffect(() => {

        getToken()

    },[])

    const getToken = async() => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/me`, {
                credentials: "include"
            });

            
            if(res.status === 401){
                setUser(null)
                return
            }

            const data = await res.json();
            
            setUser(data.user)
            

        } catch (err) {

            console.error(err);
        }
    };

    const signup = async(data) => {
        try{
            const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/register`,{
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify(data)
            })

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || 'Failed to create user');
            }

            navigate('/verifyEmail')

        } catch (error) {
            console.error('Error creating user:', error)
            throw error;
        }
    }

    const login = async(data) => {
        try{
            const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`,{
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify(data)
            })  

            const resData = await res.json()

            if (res.status == 403){
                return navigate('/verifyEmail')
            }

            if (!res.ok) {
                throw new Error(resData.message || 'Failed to login.')
            }

            await getToken();
            navigate('/profile')

        } catch (error) {
            console.error('Error logging in user:', error)
            throw error;
        }
    }

    const logout = async() => {
        try {
            await fetch(`${import.meta.env.VITE_API_URL}/auth/logout`, {
                method: "POST",
                credentials: "include"
            });

            setUser(null);
            navigate('/');

        } catch (err) {
            console.error("Logout failed:", err);
        }
    };

    const uploadProfileImage = async(formData) => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/users/uploadAvatar/${user._id}`,{
                    method: "PUT",
                    body: formData,
                    credentials: "include",
                }
            );

            const data = await res.json();

            if (data.imageUrl) {
                
                await getToken(); 
            }

        } catch (err) {
            console.error(err);
        }
    };

    const verifyEmail = async(data) => {
        try{

            const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/verifyEmail`,{
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify(data)
            })

            const massage = await res.json();

            if (!res.ok) {
                throw new Error(massage.message || 'Failed to verify');
            }
            
            navigate('/login')

        }catch(error){
            console.error(error);
            throw error
        }
    }



    return(<>

        <AuthContext.Provider value={{ signup, login, logout, uploadProfileImage, getToken, verifyEmail, user}}>
            {children}
        </AuthContext.Provider>
    
    </>)
}

