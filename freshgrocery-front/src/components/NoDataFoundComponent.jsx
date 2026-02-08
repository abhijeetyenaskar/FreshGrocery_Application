import { ArrowLeft, ShoppingBag } from "lucide-react";

const NoDataFoundComponent = ({ onBrowse,title,subtitle }) => {
    return (
        <div className="flex flex-col items-center justify-center fixed top-0 right-0 left-0 bottom-0 px-4 text-center">
            <div className="flex items-center justify-center w-24 h-24 rounded-full bg-green-100 dark:bg-gray-800 animate-bounce-slow">
                <ShoppingBag className="w-12 h-12 text-green-600" />
            </div>

            <h2 className="animate-tracking-in-expand mt-6 text-2xl text-gray-800 dark:text-white">
                {title}
            </h2>

            <p className="mt-2 max-w-md text-gray-500 dark:text-gray-400">
                {subtitle}
            </p>

            <button
                onClick={onBrowse}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-green-600 px-6 py-3 text-white font-medium shadow-md hover:bg-green-700 transition"
            >
                <ArrowLeft size={18} />
                Browse Fresh Groceries
            </button>
        </div>
    );
};

export default NoDataFoundComponent;
