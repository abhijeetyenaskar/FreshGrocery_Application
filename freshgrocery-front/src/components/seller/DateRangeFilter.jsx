import { motion } from "framer-motion";

const DateRangeFilter = ({ dateRange, changeDateRange }) => {

    const changeDateRangeHandler = (e) => {
        changeDateRange((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className=" inline-block w-full mb-2"
        >
            <div className="flex gap-2 sm:ml-auto">
                <input
                    type="date"
                    name="startDate"
                    value={new Date(dateRange.startDate).toISOString().split("T")[0]}
                    onChange={changeDateRangeHandler}
                    className="flex-1 px-3 py-2 border border-gray-400  dark:border-green-400  text-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300 text-sm"
                />
                <input
                    type="date"
                    name="endDate"
                    value={new Date(dateRange.endDate).toISOString().split("T")[0]}
                    onChange={changeDateRangeHandler}
                    className="px-3 flex-1 py-2 border border-gray-400  dark:border-green-400  text-gray-500  rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300 text-sm"
                />
            </div>
        </motion.div>
    );
};

export default DateRangeFilter;
