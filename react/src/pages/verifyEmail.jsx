import { useState } from "react";
import { useAuth } from "../contexts/authContext";

const VerifyEmail = () => {

    const [message, setMessage] = useState(null);
    const { verifyEmail } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { verificationCode } = e.target.elements;

        try {
            await verifyEmail({ code: verificationCode.value });

            setMessage({ type: "success", text: "Account verified successfully." });
            
            e.target.reset();

        } catch (err) {
            setMessage({ type: "error", text: err.message || "Verification failed." });
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-white to-green-50 p-6">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white/80 backdrop-blur-md border border-green-100 shadow-lg rounded-2xl p-8 flex flex-col gap-5 text-green-700"
            >
                <h2 className="text-3xl font-semibold text-center text-black tracking-wide">
                    Verify Email
                </h2>

                <input
                    name="verificationCode"
                    type="text"
                    placeholder="Verification code"
                    required
                    className="defaultInput"
                />

                <button className="defaultButton">
                    Submit
                </button>

                {message && (
                    <div className={`p-2 rounded ${
                        message.type === "error"? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
                    }`}>
                        {message.text}
                    </div>
                )}
            </form>
        </div>
    );
};

export default VerifyEmail;