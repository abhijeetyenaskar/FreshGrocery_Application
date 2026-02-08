import { motion } from 'framer-motion';
import { useMemo } from 'react';
import NoDataFoundComponent from '../../components/NoDataFoundComponent';
import PageLoading from '../../components/PageLoading';
import { PAYMENT_STATUS_COLORS, STATUS_COLORS } from '../../components/SellerStatus';
import { useUser } from '../../context/user/UserContext';

const UserTransactions = () => {
    const { transactions, transactionLoading } = useUser();


    const groupTransactions = useMemo(() => {
        if (!transactions?.length) return {};
        return transactions.reduce((acc, tx) => {
            const orderId = tx.orderId;
            if (!acc[orderId]) {
                acc[orderId] = [];
            }
            acc[orderId].push(tx);
            return acc;
        }, {})
    }, [transactions]);

    return (
        <div className="">

            {transactionLoading ? <PageLoading title={"Transactions Loading"} /> : groupTransactions !== null ? <div className='flex flex-col gap-3 pt-1'>
                <motion.h1 initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2 }} className="text-xl px-4 uppercase tracking-widest text-left mb-1 text-green-500 rounded-full animate-tracking-in-expand">
                    Transactions
                </motion.h1>

                {Object.entries(groupTransactions).map(([orderId, txs]) => <div className="text-gray-500 border-2 border-green-200 dark:border-gray-900 rounded-lg pt-3 pb-0 px-2 relative bg-green-50 dark:bg-gray-800/30 ">
                    <h2 className={`text-sm text-gray-800 dark:text-gray-400 mb-1 `}>
                        OID#{orderId?.slice(0, 6).toUpperCase()}
                    </h2>
                    {txs.map((tx, index) => <motion.button
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: (index * 2) / 10 }}
                        className={`px-4 py-2 w-full rounded-xl transition-all duration-700 cursor-pointer border-2 bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800 shadow-sm flex justify-between items-center relative mb-2`}
                    >
                        <div className="text-left">
                            <h2 className={`text-xs text-gray-400 mb-1 `}>
                                SID#{tx.sellerId?.slice(0, 6).toUpperCase()}
                            </h2>
                            <p className="text-xs text-gray-800 dark:text-green-400">
                                {new Date(tx.createdAt || Date.now()).toLocaleString()}
                            </p>

                        </div>

                        <div className="text-gray-300 flex items-center gap-2 justify-center">
                            <p className="text-green-500 text-left  inline-block">{tx.paymentMethod}</p>
                            <p>|</p>
                            <p className={` ${PAYMENT_STATUS_COLORS[tx.status]} w-24 bg-white dark:bg-gray-950 text-gray-500`}>{tx.status}</p>
                        </div>
                        <div className="text-right min-w-36">
                            <p className={`text-green-600  dark:text-green-400`}>
                                ₹{tx.totalAmount.toFixed(2)}{" "}
                            </p>
                            <p className='text-xs text-rose-400'>Incl Tax - ₹{tx.tax}</p>
                        </div>
                    </motion.button>
                    )}
                </div>)}
            </div> : <NoDataFoundComponent onBrowse={() => { }} title={"No Transaction Found"} subtitle={"Please Order something to have transactions over here."} />};
        </div>)

};
export default UserTransactions