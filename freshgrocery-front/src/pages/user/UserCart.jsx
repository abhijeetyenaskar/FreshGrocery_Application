import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import NoDataFoundComponent from "../../components/NoDataFoundComponent";
import PageLoading from "../../components/PageLoading";
import { useApplication } from '../../context/application/ApplicationContext';

const UserCart = () => {
    const { navigate, cartLoading, cartData, removeToCartHandler, addToCartHandler } = useApplication();
    return cartLoading ?
        <PageLoading title={"Cart Loading"} /> : (!cartData || !cartData.cartSessionBySeller?.length > 0) ?
            <NoDataFoundComponent onBrowse={() => navigate("/products")} title={"Empty Cart"} subtitle={"Start adding fresh groceries to your cart!"} />
            :
            <div
                className="fixed top-0 right-0 left-0 bottom-0 overflow-y-auto pt-24 px-4 md:px-10 pb-5 bg-gray-50 dark:bg-gray-950 transition-all duration-300"
            >
                <motion.h1 initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2 }} className="text-xl uppercase tracking-widest text-left mb-1 text-green-500 rounded-full animate-tracking-in-expand">
                    Shopping Cart
                </motion.h1>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                    <div className="col-span-1 lg:col-span-3">
                        <AnimatePresence>
                            {cartData.cartSessionBySeller.map((sellerGroup, sIndex) => (
                                <motion.div
                                    key={sIndex}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.4 }}
                                    className="bg-white dark:bg-gray-950 border-2 border-green-200 dark:border-gray-900 rounded-2xl shadow-lg mb-3 p-4 hover:shadow-xl transition"
                                >
                                    <h2 className="text-lg text-green-600 dark:text-green-400 mb-4 uppercase text-left">
                                        Seller <span className="text-amber-400">#{sellerGroup.seller.substring(sellerGroup.seller.length - 5)}</span>
                                    </h2>

                                    <div className="space-y-2">
                                        {sellerGroup.sellerProducts.map((product, pIndex) => (
                                            <motion.div
                                                key={pIndex}
                                                layout
                                                whileHover={{ scale: 1.01 }}
                                                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                                                className="flex items-center justify-between bg-green-500/5 border-b dark:border-gray-700 p-2 rounded-lg last:border-none"
                                            >
                                                <div className="flex items-center gap-4 w-full md:w-2/3">
                                                    <motion.img
                                                        src={product.images}
                                                        alt={product.name}
                                                        className="w-12 h-12 rounded-lg object-cover"
                                                        whileHover={{ scale: 1.1 }}
                                                        transition={{ duration: 0.3 }}
                                                    />
                                                    <div>
                                                        <h3 className="text-sm lg:text-lg text-gray-800 dark:text-gray-100">
                                                            {product.name}
                                                            <span className="text-xs text-gray-500 dark:text-gray-400">
                                                                {" "}
                                                                ({product.weight})
                                                            </span>
                                                        </h3>
                                                        <p className="text-xs text-gray-600 dark:text-gray-300">
                                                            ₹{product.offerPrice} × <span className="text-sm md:text-lg text-gray-600 dark:text-green-500 animate-bounce">{product.quantity} {product.weight.split(" ")[1]}</span>

                                                        </p>

                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-3 mt-3 md:mt-0">
                                                    <p className="text-sm md:text-lg font-medium text-gray-800 dark:text-gray-100">
                                                        ₹{product.cartItemTotal.toFixed(2)} +
                                                        <span className="px-2 rounded-full text-xs text-green-500">₹{product.cartItemTaxAmount.toFixed(2)}</span>
                                                    </p>
                                                    <motion.button
                                                        whileHover={{ scale: 1.03 }}
                                                        whileTap={{ scale: 0.9 }}
                                                        disabled={!(product.quantity < product.stockCount)}
                                                        className={`flex justify-center items-center
                                             w-5 md:w-8 h-5 md:h-8 rounded-full ${product.quantity < product.stockCount ? "bg-green-300 hover:bg-green-400 cursor-pointer" : "bg-red-500 hover:bg-red-600 cursor-not-allowed"} shadow shadow-green-600 transition`}
                                                        onClick={() => addToCartHandler(product.productId, product?.sellerId)}>
                                                        <Plus size={18} />
                                                    </motion.button>
                                                    <motion.button
                                                        whileHover={{ scale: 1.03 }}
                                                        whileTap={{ scale: 0.9 }}
                                                        className="cursor-pointer flex justify-center items-center
                                            w-5 md:w-8 h-5 md:h-8 rounded-full bg-gray-600 hover:bg-gray-900 shadow text-white shadow-gray-600 transition"
                                                        onClick={() => removeToCartHandler(product.productId, product?.sellerId)}>
                                                        <Minus size={18} />
                                                    </motion.button>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>

                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="flex justify-between items-center gap-4 mt-2 text-gray-700 dark:text-gray-300"
                                    >
                                        <div className="text-left">
                                            <p className="text-sm"><span className="w-16 inline-block">Subtotal</span>: ₹ {sellerGroup.sellerTotal.subTotal.toFixed(2)}</p><p className="text-xs"><span className="w-16 inline-block">Tax</span>: ₹ {sellerGroup.sellerTotal.totalTaxAmount.toFixed(2)}</p>
                                        </div>
                                        <p className="text-xl text-center text-green-600 dark:text-green-400 px-3">
                                            Total :
                                            <span className="text-amber-600 dark:text-amber-400 ">                                            ₹ {(
                                                sellerGroup.sellerTotal.subTotal +
                                                sellerGroup.sellerTotal.totalTaxAmount
                                            ).toFixed(2)}
                                            </span>

                                        </p>
                                    </motion.div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                    <div className="">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="bg-white dark:bg-gray-950 border-2 border-green-200 dark:border-gray-900 rounded-2xl shadow-lg p-6"
                        >
                            <p className="flex justify-between items-center text-gray-700 dark:text-gray-300 text-sm">
                                <span>Total Subtotal</span>
                                <span>₹ {cartData.totalCartAmount.totalAmount.toFixed(2)}</span>
                            </p>
                            <p className="flex justify-between items-center text-gray-700 dark:text-gray-300 text-sm">
                                <span>Total Tax</span>
                                <span>₹ {cartData.totalCartAmount.totalTax.toFixed(2)}</span>
                            </p>
                            <h2 className="flex justify-between items-center text-xl text-green-600 dark:text-green-400 mt-2">
                                <span>Total Amount</span>
                                <span className="text-amber-400">₹ {cartData.totalCartAmount.total.toFixed(2)}</span>
                            </h2>

                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                disabled={!(cartData?.cartSessionBySeller.length > 0)}
                                className="cursor-pointer w-full px-6 py-2 mt-2 border-2 border-green-300 hover:bg-green-500 text-green-500 hover:text-white dark:text-white rounded-md transition"
                                onClick={() => navigate("/user/checkout")}
                            >
                                {cartData?.cartSessionBySeller.length > 0 ?"Proceed to Checkout":"Add CartItems"}
                                
                            </motion.button>
                        </motion.div>
                    </div>

                </div>

            </div>
};

export default UserCart;