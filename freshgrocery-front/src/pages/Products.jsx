import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, ShoppingBag, Store } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useApplication } from "../context/application/ApplicationContext";
import PageLoading from "../components/PageLoading";

const Products = () => {
    const { userproducts, productLoading } = useApplication();
    const navigate = useNavigate();

    return (
        <div
            className="fixed top-0 right-0 left-0 bottom-0 overflow-y-auto w-full bg-gray-50 dark:bg-gray-950 pt-20 md:pt-24 py-10 px-4 md:px-6 overflow-hidden"
        >
            <motion.div
                animate={{ y: [0, -10, 0], scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
                className="absolute w-72 h-72 rounded-full bg-green-300/30 dark:bg-gray-500/20 top-16 left-16 blur-3xl"
            />
            <motion.div
                animate={{ y: [0, 15, 0], scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                className="absolute w-64 h-64 rounded-full bg-green-100/40 dark:bg-green-600/20 bottom-10 right-16 blur-3xl"
            />

            {productLoading ?
                <PageLoading title={"Product Loading"} /> :
                <div className="space-y-3 relative z-10">
                    {userproducts?.length > 0 ? (
                        userproducts.map((seller, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                className="bg-white dark:bg-gray-950 rounded-3xl py-8 px-4 md:px-6 border-2 border-gray-100 dark:border-gray-800 shadow-sm backdrop-blur-md"
                            >
                                <div className="flex justify-between items-center gap-3 mb-5 border-b border-green-500 dark:border-green-700 pb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-green-100 dark:bg-amber-800 p-2 rounded-full">
                                            <Store className="text-amber-600 dark:text-white w-5 h-5" />
                                        </div>
                                        <h2 className="text-xl md:text-2xl text-green-800 dark:text-green-200">
                                            {seller.sellerName}
                                        </h2>
                                    </div>
                                    <button
                                        onClick={() => navigate(`/products/${seller.sellerName.toLowerCase()}`)}
                                        className="relative flex justify-center items-center border group border-amber-500 h-10 w-10 rounded-full text-amber-500 overflow-hidden cursor-pointer"
                                        title="More Products"
                                    >
                                        <ChevronRight className="rounded-full w-5 h-5 absolute transition-all duration-500 group-hover:left-10 bg-amber-500 text-white" />
                                        <ChevronRight className="rounded-full border w-5 h-5 absolute transition-all duration-500 -left-8 group-hover:left-2" />
                                    </button>
                                </div>

                                {seller.products?.length > 0 ? (
                                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2">
                                        {seller.products.slice(0, 5).map((product, idx) => (
                                            <motion.div
                                                key={idx}
                                                whileHover={{ scale: 1.03 }}
                                                whileTap={{ scale: 0.97 }}
                                                className="relative bg-white dark:bg-gray-950 rounded-2xl border-2 border-green-300 dark:border-gray-800 shadow hover:shadow-lg overflow-hidden transition duration-300"
                                            >
                                                <div className="h-20 sm:h-28 md:h-32 lg:h-40 bg-green-100 backdrop-blur-lg dark:bg-gray-900 flex items-center justify-center overflow-hidden">
                                                    <img
                                                        src={product.images || "/placeholder.png"}
                                                        alt={product.name}
                                                        className="object-contain w-full h-full transition-transform duration-500 hover:scale-105"
                                                    />
                                                </div>
                                                <div className="px-2 sm:px-4 py-2 space-y-0.5">
                                                    <h3 className="text-sm md:text-lg font-semibold text-green-700 dark:text-green-200 truncate">
                                                        {product.name}
                                                    </h3>
                                                    <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 truncate">
                                                        {product.category || "Uncategorized"}
                                                    </p>
                                                    <div className="flex items-center justify-between mt-2">
                                                        <p>
                                                            <span className="text-green-600 dark:text-green-300 text-sm  sm:text-lg md:text-xl lg:text-2xl font-semibold">
                                                                ₹{product.offerPrice || "--"}
                                                            </span>
                                                            <span className="relative text-green-600 dark:text-green-400  ml-2">
                                                                ₹{product.price || "--"}
                                                                <span className="absolute top-0 left-[50%] w-px h-full bg-green-700 dark:bg-green-100 rotate-45"></span>
                                                            </span>
                                                        </p>
                                                        <motion.button
                                                            whileHover={{ scale: 1.05 }}
                                                            whileTap={{ scale: 0.95 }}
                                                            className="px-2 sm:px-3 py-2 sm:py-1 text-sm rounded-full bg-green-500 text-white hover:bg-green-600 transition"
                                                            onClick={() => navigate(`/products/${seller.sellerName.toLowerCase()}/${product.name}`)}
                                                        >
                                                            <span className="hidden sm:block">View</span>
                                                            <span className="sm:hidden block">
                                                                <ShoppingBag className="" size={8}/>
                                                            </span>
                                                        </motion.button>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
                                        No products available from this seller.
                                    </p>
                                )}
                            </motion.div>
                        ))
                    ) : (
                        <div className="h-74 text-xl lg:text-3xl flex justify-center items-center border-2 border-green-100 dark:border-gray-900 tracking-widest uppercase text-center  text-gray-800 dark:text-gray-300 bg-green-50 rounded-lg">
                            <h2>
                                No<br></br>Sellers or Products<br></br>available.
                            </h2>
                        </div>
                    )}
                </div>
            }
        </div>
    );
};

export default Products;