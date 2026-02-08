import { motion } from 'framer-motion';

export const InputElements = ({ details }) => {
    return (
        <div className="flex items-center w-full border-2 border-gray-300 dark:border-gray-700 h-11 rounded-full overflow-hidden pl-6 gap-2 mt-3 focus-within:border-green-500 transition">
            {details.icon}
            <input
                type={details.type}
                placeholder={details.placeholder}
                name={details.name}
                value={details.value}
                onChange={details.changeHandler}
                className="bg-transparent text-black dark:text-gray-200 placeholder-gray-400 outline-none text-sm w-full h-full"
                required
            />
        </div>
    )
}

export const FormButton = ({ info }) => {
    return (
        <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={info.wait}
            className="mt-4 w-full h-11 rounded-full text-gray-950 hover:text-white dark:text-white border-2 border-green-500 hover:bg-green-600 cursor-pointer transition text-lg"
        >
            {info.wait ? "Please wait..." : info.label}
        </motion.button>
    )
}

