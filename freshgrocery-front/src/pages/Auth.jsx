import { motion } from 'framer-motion';
import React, { useRef } from 'react';
import { FaLock, FaUser } from 'react-icons/fa6';
import { IoMdMail } from 'react-icons/io';
import { Link } from 'react-router-dom';
import { FormButton, InputElements } from '../components/FormsComponents';
import { useAuth } from '../context/AuthContext';

const Auth = () => {

    const { login, signup, wait, setWait } = useAuth();
    const [state, setState] = React.useState(true);
    const signRef = useRef();
    const loginRef = useRef();

    const animation = {
        show: { opacity: 1 }, hidden: { opacity: 0 }
    }

    return (
        <div
            className="absolute top-0 right-0 bottom-0 left-0 flex items-center justify-center bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-950 overflow-hidden"
        >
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


            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="rounded-3xl flex flex-col items-center justify-center px-5 md:px-10 py-8 w-[85%] md:w-[50%]"
            >
                <p className="text-4xl text-gray-800 dark:text-gray-200 mb-2">
                    {state ? "Login" : "Sign Up"}
                </p>

                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Welcome {state ? "back" : "aboard"}! Please{" "}
                    {state ? "sign in" : "create an account"} to continue.
                </p>

                <motion.form
                    ref={loginRef}
                    variants={animation}
                    initial="hidden"
                    animate={state ? "show" : "hidden"}
                    transition={{ duration: 0.6 }}
                    onSubmit={(e) => {
                        e.preventDefault();
                        setWait((prev) => ({ ...prev, auth: true }));
                        login({ email: loginRef.current[0].value, password: loginRef.current[1].value });
                    }}
                    onClick={(e) => e.stopPropagation()}
                    className={`${state ? "flex flex-col items-center justify-center" : "hidden"} w-full`}
                >
                    <InputElements details={{ icon: <IoMdMail className="text-green-500" />, type: "email", placeholder: "Email", name: "email" }} />
                    <InputElements details={{ icon: <FaLock className="text-green-500" />, type: "password", placeholder: "Password", name: "password" }} />
                    <div className="w-full px-2 mt-2 text-right">
                        <Link
                            className="text-sm text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 transition"
                            to="/auth/forget"
                        >
                            Forgot password?
                        </Link>
                    </div>
                    <FormButton info={{ wait: wait.auth, label: "Login" }} />
                </motion.form>

                <motion.form
                    ref={signRef}
                    variants={animation}
                    initial="hidden"
                    animate={!state ? "show" : "hidden"}
                    transition={{ duration: 0.6 }}
                    onSubmit={(e) => {
                        e.preventDefault();
                        setWait((prev) => ({ ...prev, auth: true }));
                        signup({
                            name: signRef.current[0].value,
                            email: signRef.current[1].value,
                            password: signRef.current[2].value
                        });
                    }}
                    onClick={(e) => e.stopPropagation()}
                    className={`${state ? "hidden" : "flex flex-col items-center justify-center"} w-full`}
                >
                    <InputElements details={{ icon: <FaUser className="text-green-500" />, type: "text", placeholder: "Name", name: "name" }} />
                    <InputElements details={{ icon: <IoMdMail className="text-green-500" />, type: "email", placeholder: "Email", name: "email" }} />
                    <InputElements details={{ icon: <FaLock className="text-green-500" />, type: "password", placeholder: "Password", name: "password" }} />
                    <FormButton info={{ wait: wait.auth, label: "Sign Up" }} />
                </motion.form>

                <p className="text-gray-700 dark:text-gray-300 text-sm mt-4">
                    {state ? "Don’t have an account?" : "Already have an account?"}{" "}
                    <button
                        onClick={() => setState((prev) => !prev)}
                        className="cursor-pointer text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 font-medium transition"
                    >
                        {state ? "Sign Up" : "Login"}
                    </button>
                </p>
            </motion.div>
        </div>)

}

export default Auth