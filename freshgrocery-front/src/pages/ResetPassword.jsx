import { useLayoutEffect, useState } from "react";
import useResetPassword from "../hooks/forget/useResetPassword";
import { Lock } from "lucide-react";
import { motion } from 'framer-motion';
import { NavLink, useNavigate } from "react-router-dom";

const ResetPassword = () => {
    const token = new URLSearchParams(window.location.search).get("token");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const [wait, setWait] = useState(false)


    useLayoutEffect(() => {
        if (!token) {
            navigate("/auth/login");
        }
    }, [])

    const resetMutation = useResetPassword(setWait);
    const submit = async (token, password) => {
        await resetMutation.mutateAsync({ token, newPassword: password });
    };

    return (
        <div className="absolute top-0 right-0 bottom-0 left-0 flex items-center justify-center bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-950 overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="rounded-3xl flex flex-col items-center justify-center px-5 md:px-10 py-8 w-[90%] md:w-[70%] lg:w-[50%]"
            >
                {/* Header */}
                <div className="text-center mb-6">
                    <h2 className="text-3xl text-green-400">
                        <Lock className="inline-block" />
                        <span>
                            Reset Password
                        </span>
                    </h2>
                    <p className="text-gray-300 text-sm mt-2">
                        Enter your New Password to Login again
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={(e) => {
                    e.preventDefault();
                    setWait(true)
                    submit(token, password)
                }} className="space-y-4 w-full">
                    <div className="flex items-center w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-5 gap-2 backdrop-blur-lg">
                        <Lock className="text-green-400 text-lg" />
                        <input
                            type="password"
                            required
                            placeholder="Enter New Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="bg-transparent text-gray-400 placeholder-gray-200 outline-none text-sm w-full h-full"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={wait}
                        className={`w-full text-[16px] h-11 rounded-full text-black dark:text-white transition-all ${wait ? "bg-green-400" : "bg-green-400 "
                            }`}

                    >
                        {wait ? "Sending..." : "Reset Password"}
                    </button>
                </form>

                {/* Footer */}
                <div className="text-center mt-5 text-sm text-gray-500">
                    Remember your password?{" "}
                    <NavLink
                        to="/auth/login"
                        className="text-green-400 font-medium hover:text-green-300 transition"
                    >
                        Login
                    </NavLink>
                </div>
            </motion.div>
        </div>
    )

};

export default ResetPassword;
