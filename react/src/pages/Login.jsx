
import { useState } from "react";
import { useAuth } from "../contexts/authContext";

const Login = () =>{

    const [message, setMessage] = useState(null);

    const {login} = useAuth();

    const handleSubmit = async(e) =>{
        e.preventDefault()

        const { email, password } = e.target.elements;

        const userData = {
            email: email?.value,
            password: password?.value,
        };
        try{
            await login(userData)

            setMessage({ type: "success", text: "Logged in successfully." });

            e.target.reset()
        }catch(error){
            setMessage({ type: "error", text: error.message || "Login failed." });
        }
        
    };

    return(
        <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-white to-green-50 p-6">

            <form 
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white/80 backdrop-blur-md border border-green-100 shadow-lg rounded-2xl p-8 flex flex-col gap-5 text-green-700"
            >

                <h2 className="text-3xl font-semibold text-center text-black tracking-wide">
                    Log In
                </h2>

                <input 
                    name="email" 
                    placeholder="Email"
                    className="defaultInput"
                    required
                />

                <input 
                    name="password" 
                    type="password"
                    placeholder="Password"
                    className="defaultInput"
                    required
                />

                <button 
                    className="defaultButton"
                >
                    Submit
                </button>

                {message && (
                    <div className={`p-2 rounded ${
                        message.type === "error" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
                    }`}>
                        {message.text}
                    </div>
                )}

            </form>
 
        </div>
    )
};

export default Login;