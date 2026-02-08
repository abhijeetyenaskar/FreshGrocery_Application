import { motion } from "framer-motion";
import { CheckCircle, Lock } from "lucide-react";
import { useState } from "react";
import { MdEmail } from "react-icons/md";
import { NavLink } from "react-router-dom";
import useForgetPassword from "../hooks/forget/useForgetPassword";

const ForgetPassword = () => {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);


    const forgetMutation = useForgetPassword(setLoading, setSuccess)

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        forgetMutation.mutate(email)
    };


    const handleResend = () => {
        if (email !== null) {
            setTime(true);
            forgetMutation.mutate(email)
        }
    };

    return (
        <div className="absolute top-0 right-0 bottom-0 left-0 flex items-center justify-center bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-950 overflow-hidden">

            <motion.div
                animate={{
                    y: [0, -10, 0],
                    scale: [1, 1.05, 1],
                }}
                transition={{
                    repeat: Infinity,
                    duration: 6,
                    ease: "easeInOut",
                }}
                className="absolute w-72 h-72 rounded-full bg-green-200/50 dark:bg-green-700/30 top-10 left-10 blur-3xl"
            ></motion.div>

            <motion.div
                animate={{
                    y: [0, 15, 0],
                    scale: [1, 1.08, 1],
                }}
                transition={{
                    repeat: Infinity,
                    duration: 7,
                    ease: "easeInOut",
                }}
                className="absolute w-64 h-64 rounded-full bg-yellow-100/50 dark:bg-green-800/30 bottom-10 right-10 blur-3xl"
            ></motion.div>

            {success ? <div className="">
                <div className="text-center">
                    <div className="flex justify-center mb-4">
                        <CheckCircle className="h-16 w-16 text-green-500 " />
                    </div>

                    <h2 className="text-2xl text-green-400 mb-2">
                        Reset Link Sent
                    </h2>

                    <p className="text-gray-400 mb-4">
                        We’ve sent a password reset link to
                        {email && (
                            <span className="block  text-amber-400 mt-1">
                                {email}
                            </span>
                        )}
                    </p>

                    <p className="text-sm text-gray-500 mb-6">
                        Please check your inbox and follow the instructions to reset your
                        password. The link will expire shortly.
                    </p>

                    <button
                        onClick={() => navigate("/auth/login")}
                        className="w-full rounded-lg bg-green-500 py-2.5 text-white font-medium hover:bg-green-600 transition"
                    >
                        Back to Login
                    </button>

                    <p

                        className="mt-3 w-full text-sm text-gray-500"
                    >
                        Didn’t receive the email?
                        <button className="px-2 cursor-pointer text-green-500" onClick={handleResend}>
                            Resend
                        </button>
                    </p>
                </div>
            </div> : <div className="w-full flex items-center justify-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="rounded-3xl flex flex-col items-center justify-center px-5 md:px-10 py-8 w-[90%] md:w-[70%] lg:w-[50%]"
                >
                    <div className="text-center mb-6">
                        <h2 className="text-3xl text-green-400">
                            <Lock className="inline-block" />
                            <span>
                                Forgot Password
                            </span>
                        </h2>
                        <p className="text-gray-300 text-sm mt-2">
                            Enter your registered email to receive a reset link
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4 w-full">
                        <div className="flex items-center w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-5 gap-2 backdrop-blur-lg">
                            <MdEmail className="text-green-400 text-lg" />
                            <input
                                type="email"
                                required
                                placeholder="Enter your email"
                                value={email}
                                autoComplete="true"
                                onChange={(e) => setEmail(e.target.value)}
                                className="bg-transparent text-gray-400 placeholder-gray-200 outline-none text-sm w-full h-full"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full text-[16px] h-11 rounded-full text-black dark:text-white transition-all ${loading ? "bg-green-400" : "bg-green-400 "
                                }`}
                        >
                            {loading ? "Sending..." : "Send Reset Link"}
                        </button>
                    </form>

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
            </div>}

        </div>
    );
};

export default ForgetPassword;
