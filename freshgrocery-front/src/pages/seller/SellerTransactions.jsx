
import { motion } from 'framer-motion';
import { Filter, RefreshCcw } from "lucide-react";
import { useMemo, useState } from "react";
import NoDataFoundComponent from "../../components/NoDataFoundComponent";
import PageLoading from "../../components/PageLoading";
import { useSeller } from '../../context/seller/SellerContext';
import useRefundMutation from "../../hooks/transaction/useRefundMutation";
import { PAYMENT_STATUS_COLORS } from '../../components/SellerStatus';


export default function SellerTransactions() {
    const { transactions = [], loadingTransactions, transactionsError } = useSeller();
    const [selected, setSelected] = useState("All");
    const [filterButton, setFilterButton] = useState(false);
    const refundMutation = useRefundMutation();
    if (transactionsError) {
        return (
            <p className="text-center text-red-500 mt-10">
                Failed to load transactions
            </p>
        );
    }

    const filterTransactions = useMemo(() => {
        if (!transactions) return [];
        if (selected !== "All") {
            return transactions.filter(item => item.status === selected);
        }
        return transactions;
    }, [transactions, selected])

    return (
        <>
            {
                loadingTransactions ? <PageLoading title={"Seller Order Transactions Loading"} /> :
                    <div>
                        <div className="flex justify-between items-center">
                            <motion.h1 initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2 }} className="text-xl px-4 mb-2 uppercase tracking-widest text-left text-green-500 rounded-full animate-tracking-in-expand">
                                Transactions
                            </motion.h1>
                            <div className="relative flex flex-col text-sm z-50">
                                <button className="peer p-2 rounded-full bg-green-100 dark:bg-gray-900 text-gray-400 shadow-sm hover:bg-gray-50 focus:outline-none" onClick={() => setFilterButton(prev => !prev)}>
                                    <Filter size={14} />
                                </button>
                                <div className={`absolute top-[100%] overflow-hidden right-0 ${filterButton ? "w-40 px-1" : "w-0"} backdrop-blur-3xl bg-white dark:bg-gray-950  rounded shadow-md text-xs mt-2 py-1 transition-all duration-300 flex flex-col gap-1 text-nowrap`}>
                                    <motion.button initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="border-2 border-green-200 dark:border-gray-800  px-4 py-2 bg-white hover:bg-green-100 dark:bg-gray-950 dark:hover:bg-green-500 rounded-lg dark:hover:text-white text-green-400 cursor-pointer" onClick={() => setSelected("All")} >All</motion.button>
                                    <motion.button initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="border-2 border-green-200 dark:border-gray-800  px-4 py-2 bg-white hover:bg-green-100 dark:bg-gray-950 dark:hover:bg-green-500 rounded-lg dark:hover:text-white text-green-400 cursor-pointer" onClick={() => setSelected("PENDING")} >Pending</motion.button>
                                    <motion.button initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }} className="border-2 border-green-200 dark:border-gray-800  px-4 py-2 bg-white hover:bg-green-100 dark:bg-gray-950 dark:hover:bg-green-500 rounded-lg dark:hover:text-white text-green-400 cursor-pointer" onClick={() => setSelected("SUCCESS")} >Success</motion.button>
                                    <motion.button initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.9 }} className="border-2 border-green-200 dark:border-gray-800  px-4 py-2 bg-white hover:bg-green-100 dark:bg-gray-950 dark:hover:bg-green-500 rounded-lg dark:hover:text-white text-green-400 cursor-pointer" onClick={() => setSelected("FAILED")} >Failed</motion.button>
                                    <motion.button initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.2 }} className="border-2 border-green-200 dark:border-gray-800  px-4 py-2 bg-white hover:bg-green-100 dark:bg-gray-950 dark:hover:bg-green-500 rounded-lg dark:hover:text-white text-green-400 cursor-pointer" onClick={() => setSelected("CANCELLED")} >Cancelled</motion.button>
                                    <motion.button initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.5 }} className="border-2 border-green-200 dark:border-gray-800  px-4 py-2 bg-white hover:bg-green-100 dark:bg-gray-950 dark:hover:bg-green-500 rounded-lg dark:hover:text-white text-green-400 cursor-pointer" onClick={() => setSelected("REFUNDED")} >Refunded</motion.button>
                                </div>
                            </div>
                        </div>
                        {
                            filterTransactions.length > 0 ?
                                <div className="">

                                    <div className="flex gap-2 flex-col">
                                        {filterTransactions.map((tx, i) => (
                                            <motion.div key={tx.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.3 }} className="border-2 border-green-200 dark:border-gray-900 bg-green-50 dark:bg-gray-950 rounded-xl shadow-sm text-gray-600 dark:text-gray-400">
                                                <div className="p-1 px-2 flex justify-between items-center">

                                                    <div className="flex flex-col items-start w-40">
                                                        <p className={`flex justify-start gap-3 text-xs  tracking-wider`}>
                                                            ORD{tx.orderId.substring(tx.orderId.length - 5).toUpperCase()}
                                                        </p>
                                                        <p className="flex justify-start gap-3">
                                                            <span className={`font-semibold ${PAYMENT_STATUS_COLORS[tx.status]}`}>
                                                                ₹ {tx.totalAmount}
                                                            </span>
                                                        </p>
                                                    </div>
                                                    <div className="flex flex-col items-start w-40 text-left">
                                                        <p className="flex justify-start gap-3">
                                                            <span >{tx.paymentType !== null ? tx.paymentType : "No Defined"}</span>
                                                        </p>

                                                        <p className="flex justify-start gap-2">
                                                            <span className={`${PAYMENT_STATUS_COLORS[tx.status]}`}>{tx.status}</span>
                                                        </p>
                                                    </div>

                                                    {tx.refundStatus && (
                                                        <div className="flex justify-start gap-3">
                                                            <span className="font-medium">Refund</span>
                                                            <span className="text-sm">
                                                                {tx.refundStatus}
                                                            </span>
                                                        </div>
                                                    )}

                                                    <div className="flex justify-end">
                                                        <button
                                                            onClick={() => refundMutation.mutate(tx.id)}
                                                            disabled={
                                                                tx.status !== "SUCCESS" ||
                                                                tx.refundStatus === "REFUNDED"
                                                            }
                                                            className="flex items-center gap-2 px-4 py-2 rounded-lg text-red-600 disabled:bg-white dark:disabled:bg-gray-950 disabled:text-gray-600 border-2 border-red-600 hover:bg-red-700 cursor-pointer disabled:cursor-not-allowed disabled:hover:bg-gray-950 hover:text-white disabled:border-gray-300 dark:disabled:border-gray-800"
                                                        >
                                                            <RefreshCcw size={16} />
                                                            Refund
                                                        </button>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div> : <NoDataFoundComponent onBrowse={() => navigate("/seller/seller-orders")} title={"No Transaction Found"} subtitle={"No Transaction has been here for any order."} />
                        }
                    </div >
            }
        </>
    );
}