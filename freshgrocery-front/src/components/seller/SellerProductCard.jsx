import { motion } from "framer-motion";
import { DollarSign, IndianRupee, Package, Pencil, Tag, Trash2, X } from "lucide-react";
import { useRef, useState } from 'react';
import { useSeller } from "../../context/seller/SellerContext";


const SellerProductCard = ({ product, delay }) => {
    const { updateProduct, deleteProduct, wait, setWait } = useSeller();
    const [update, setUpdate] = useState(false);
    const productRef = useRef();

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: (delay * 3) / 10 }}
            className={`${product.stockCount <= 5 ? "dark:bg-red-500/10" : "dark:bg-green-500/10"} text-nowrap relative rounded-xl overflow-hidden group shadow-md bg-white hover:shadow-lg border-2 border-green-300 dark:border-gray-900  duration-300`}
        >
            <div className={`absolute  text-xs rounded-full z-30  top-2 right-2 bg-green-100 overflow-hidden p-0.5`} title={"Stock Count"}>
                <p className={`px-2 rounded-full text-green-700 `}>{product.stockCount}{" "} Qty
                </p>
                <p className="text-[8px] text-gray-600 text-center">{product.stockCount <= 5 ? "Out Stock" : "In Stock"}</p>
            </div>

            <div className="relative z-20 overflow-hidden">
                <img
                    src={product.images}
                    alt={product.name}
                    className={`w-full h-40 object-contain  duration-500 ${product.stockCount <= 5 ? "bg-rose-200" : "bg-green-200"}  group-hover:scale-105`}
                />
            </div>

            <div className="relative z-30 py-2 space-y-0.5 px-3 ">
                <p className={`text-lg ${product.stockCount <= 5 ? "text-rose-500" : "text-green-500"} flex items-center gap-2`}>
                    <Package size={16} /> {product.name} <span>({product.weight})</span>
                </p>
                <p className="text-xs text-gray-500 flex items-center gap-2">
                    <Tag size={14} /> {product.category}
                </p>
                <p className={`text-xl font-bold ${product.stockCount <= 5 ? "text-rose-500" : "text-green-500"} flex items-center gap-1`}>
                    <IndianRupee size={18} /> {product.offerPrice}
                    <span className="text-sm text-gray-400 line-through ml-2">
                        {product.price}
                    </span>
                </p>
            </div>
            <div className={`bg-white dark:bg-green-200 z-40 absolute ${update ? "top-0" : "top-[100%]"} right-0 bottom-0 left-0 transition-all duration-700 p-5 rounded-lg overflow-hidden`}>
                <h2 className='text-green-500 dark:text-green-950 border-b border-green-800 text-lg '>Edit Product</h2>
                <form ref={productRef} className="flex flex-col gap-2 py-2 text-sm"
                    onSubmit={(e) => {
                        try {
                            e.preventDefault();
                            setWait(true);
                            updateProduct({ productId: product.productId, price: Number(productRef.current[0].value), offerPrice: Number(productRef.current[1].value), stockCount: Number(productRef.current[2].value) })
                        } catch (error) {
                            console.log(error)
                        }
                    }}>
                    <div className="relative">
                        <DollarSign className="absolute left-4 top-3 text-green-500" size={14} />
                        <input
                            id="product-price"
                            type="number"
                            name="price"
                            defaultValue={product.price}
                            placeholder="Price"
                            required
                            className="pl-9 pr-3 py-2 w-full border border-gray-300 rounded-full text-gray-700 dark:text-gray-700 outline-none focus:ring-2 focus:ring-green-500 transition"
                        />
                    </div>

                    <div className="relative">
                        <DollarSign className="absolute left-4 top-3 text-yellow-500" size={14} />
                        <input
                            id="offer-price"
                            type="number"
                            name="offerPrice"
                            defaultValue={product.offerPrice}
                            placeholder="Offer Price"
                            required
                            className="pl-9 pr-3 py-2 w-full border border-gray-300  rounded-full text-gray-700 dark:text-gray-700 outline-none focus:ring-2 focus:ring-yellow-500 transition"
                        />
                    </div>
                    <div className="relative">
                        <Package className="absolute left-4 top-3 text-yellow-500" size={14} />
                        <input
                            id="stock-quantity"
                            type="number"
                            name="stockCount"
                            defaultValue={product.stockCount}
                            placeholder="Stock"
                            required
                            className="pl-9 pr-3 py-2 w-full border border-gray-300 rounded-full text-gray-700 dark:text-gray-700 outline-none focus:ring-2 focus:ring-yellow-500 transition"
                        />
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.95 }}
                        type="submit"
                        disabled={wait}
                        className={`w-full ${wait ? "bg-rose-600 hover:bg-rose-700" : "bg-green-600 hover:bg-green-700"} text-white font-medium rounded-full px-6 py-2 shadow-md transition cursor-pointer`}
                    >
                        {wait ? "Please Wait" : "Update"}
                    </motion.button>
                </form>

                <button className=' absolute right-1 top-1 text-green-600 hover:text-green-700 bg-green-100 cursor-pointer p-2 rounded-full shadow hover:shadow-md transition' onClick={() => setUpdate(false)}>
                    <X size={14} />
                </button>
            </div>

            <motion.button
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setUpdate(true)}
                className={`bg-green-100 text-green-800 p-1.5  shadow absolute top-2 z-30 left-2 rounded-full cursor-pointer`}
                title="Edit Product"
            >
                <Pencil size={14} />
            </motion.button>

            <motion.button
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                    deleteProduct(product?.productId)
                }}
                className={`bg-green-100 text-green-800 p-1.5  shadow absolute top-2 z-30 left-10 rounded-full cursor-pointer`}
                title="Delete Product"
            >
                <Trash2 size={14} />
            </motion.button>

        </motion.div>
    )
}

export default SellerProductCard