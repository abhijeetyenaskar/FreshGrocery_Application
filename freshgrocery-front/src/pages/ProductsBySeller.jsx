import { motion } from "framer-motion";
import { Store } from "lucide-react";
import { useNavigate, useParams } from 'react-router-dom';
import Breadcrumb from "../components/BreadCrumb";
import { useApplication } from "../context/application/ApplicationContext";
import PageLoading from "../components/PageLoading";

const ProductsBySeller = () => {
    const { userproducts, productLoading, capitalizedText } = useApplication();
    const { sellername } = useParams();
    const navigate = useNavigate();

    const sellerProducts = (sellerName) => {
        return userproducts.filter(seller => seller.sellerName === capitalizedText(sellername));
    }

    return (
        <div
            className="fixed top-0 right-0 left-0 bottom-0 overflow-y-scroll w-full bg-gray-50 dark:bg-gray-950 pt-24 py-6 px-4 md:px-6 overflow-hidden"
        >
            {/* Floating glow circles */}
            <motion.div
                animate={{ y: [0, -10, 0], scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
                className="absolute w-72 h-72 rounded-full bg-green-300/30 dark:bg-green-500/20 top-16 left-16 blur-3xl"
            />
            <motion.div
                animate={{ y: [0, 15, 0], scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                className="absolute w-64 h-64 rounded-full bg-green-100/40 dark:bg-green-600/20 bottom-16 right-16 blur-3xl"
            />


            {/* Seller sections */}
            <div className="relative z-10">
                <Breadcrumb />

                {productLoading ? <PageLoading title={"Product Loading"} /> :
                    <>
                        {userproducts?.length > 0 ? (
                            sellerProducts(sellername)?.map((seller, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="p-4 md:px-6"
                                >
                                    {/* Seller Header */}
                                    <div className="flex justify-between items-center gap-3 mb-5 border-b border-green-100 dark:border-green-700 pb-3">
                                        {/* Header */}
                                        <motion.h1
                                            initial={{ y: -30, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            transition={{ duration: 0.6 }}
                                            className="flex items-center gap-3 text-xl md:text-2xl text-green-700 dark:text-green-300 text-center"
                                        >
                                            <div className="bg-green-100 dark:bg-green-800 p-2 rounded-full">
                                                <Store className="text-green-600 dark:text-white w-5 h-5" />
                                            </div>
                                            <p className="text-green-800 dark:text-green-200">
                                                {seller.sellerName} Products
                                            </p>
                                        </motion.h1>
                                    </div>

                                    {/* Product Cards */}
                                    {seller.products?.length > 0 ? (
                                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2">
                                            {seller.products.map((product, idx) => (
                                                <motion.div
                                                    key={idx}
                                                    whileHover={{ scale: 1.03 }}
                                                    whileTap={{ scale: 0.97 }}
                                                    className="relative bg-white dark:bg-gray-950 rounded-2xl border-2 border-green-300 dark:border-gray-800 shadow hover:shadow-lg overflow-hidden transition duration-300"
                                                >
                                                    <div className="h-40 bg-green-100 dark:bg-gray-900 flex items-center justify-center overflow-hidden">
                                                        <img
                                                            src={product.images || "/placeholder.png"}
                                                            alt={product.name}
                                                            className="object-contain w-full h-full transition-transform duration-500 hover:scale-105"
                                                        />
                                                    </div>
                                                    <div className="px-4 py-2 space-y-0.5">
                                                        <h3 className="text-lg font-semibold text-green-700 dark:text-green-200 truncate">
                                                            {product.name}
                                                        </h3>
                                                        <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                                                            {product.category || "Uncategorized"}
                                                        </p>
                                                        <div className="flex items-center justify-between mt-2">
                                                            <p>
                                                                <span className="text-green-600 dark:text-green-300  text-lg md:text-xl lg:text-2xl font-semibold">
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
                                                                className="px-3 py-1 text-sm rounded-full bg-green-500 text-white hover:bg-green-600 transition"
                                                                onClick={() => navigate(`/products/${seller.sellerName.toLowerCase()}/${product.name.toLowerCase()}`)}
                                                            >
                                                                View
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
                            <div className="text-center text-gray-600 dark:text-gray-300">
                                No sellers or products available.
                            </div>
                        )}
                    </>

                }

            </div>
        </div>
    );
}

export default ProductsBySeller