import { motion } from "framer-motion";
import { ArrowLeft, Home } from "lucide-react";
import { NavLink } from "react-router-dom";

const PageNotFound = () => {
    return (
        <div className="fixed pt-24 top-0 right-0 bottom-0 left-0 overflow-y-auto bg-gray-50 dark:bg-gray-950 px-8 py-4 flex justify-center items-center">

            <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <motion.h1
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-7xl font-extrabold text-first dark:text-green-400"
                >
                    404
                </motion.h1>

                <h2 className="mt-4 text-2xl font-semibold text-gray-800 dark:text-gray-100">
                    Page Not Found
                </h2>

                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    The page you’re looking for doesn’t exist or has been moved.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                    <NavLink
                        to="/"
                        className="flex items-center justify-center gap-2
              px-6 py-2.5 rounded-full
              bg-first text-white
              hover:opacity-90 transition"
                    >
                        <Home size={18} />
                        Go Home
                    </NavLink>

                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center justify-center gap-2
              px-6 py-2.5 rounded-full
              border border-gray-300 dark:border-gray-600
              text-gray-700 dark:text-gray-200
              hover:bg-gray-100 dark:hover:bg-gray-800
              transition"
                    >
                        <ArrowLeft size={18} />
                        Go Back
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default PageNotFound;
