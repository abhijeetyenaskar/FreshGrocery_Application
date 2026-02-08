import { motion } from "framer-motion";
import { WifiOff } from 'lucide-react';

const OfflineStatusBanner = () => {
    return <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="fixed top-0 right-0 bottom-0 left-0 px-5 flex justify-center items-center shadow-xl text-xs text-white dark:bg-gray-950 dark:text-white text-center py-1 z-50"
    >
        <div className="text-4xl flex flex-col gap-3 items-center">
            <WifiOff className="w-20 h-20 text-amber-300 text-shadow-2xs text-shadow-amber-500" />
            <div className="">
                <h2 className="">
                    You are <span className="dark:text-green-500">Offline</span>!
                </h2>
                <p className="text-sm font-extralight">Please check your Internet Connection</p>
            </div>
        </div>
    </motion.div>
};


export default OfflineStatusBanner;
