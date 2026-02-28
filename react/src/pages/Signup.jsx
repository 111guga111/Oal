import { useState } from "react";
import { useAuth } from "../contexts/authContext";


const Signup = () =>{

    const [message, setMessage] = useState(null);

    const { signup } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { username, email, password } = e.target.elements;

        const userData = {
            username: username?.value,
            email: email?.value,
            password: password?.value
        };

        try {
            await signup(userData);

            setMessage({ type: "success", text: "Account created successfully." });

            e.target.reset();
        } catch (err) {
            setMessage({ type: "error", text: err.message || "Signup failed." });
        }
    };

    return(
        <div className="h-screen flex items-center justify-center bg-linear-to-b from-white to-green-50 p-6">

            <form 
                onSubmit={handleSubmit}
                className="w-full max-w-md min-h-[30vh] max-h-[60vh] flex flex-col gap-6 p-4 border rounded-2xl"
            >

                <h2 className="text-3xl font-semibold text-center text-black tracking-wide">
                    Create Account
                </h2>

                <input 
                    name="username" 
                    placeholder="Username"
                    className="defaultInput"
                    required
                />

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
                    type="submit"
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

export default Signup;