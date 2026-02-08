import axios from "axios";
import { motion } from "framer-motion";
import { DollarSign, FileText, Package, Percent, Tag, UploadCloud, Weight } from "lucide-react";
import { useRef, useState } from 'react';
import toast from "react-hot-toast";
import useSubmitSellerProduct from "../../hooks/product/useSubmitSellerProduct";


const SellerAddProduct = () => {

    const [uploadWait, setUploadWait] = useState(false);
    const [file, setFile] = useState(null);
    const productRef = useRef();
    const productMutation = useSubmitSellerProduct();

    const onUploadProductHandler = async (image, productReference) => {
        try {
            if (image === null) {
                toast.error("Image is required");
                throw new Error("Image Not Found");
            }

            const productData = new FormData();
            productData.append("image", image);
            const product = {};
            for (let index = 0; index < productReference.length - 1; index++) {
                const { name, value } = productReference[index];
                product[name] = value;
            }
            productData.append("product", new Blob([JSON.stringify(product)], { type: "application/json" }));

            productMutation.mutateAsync(productData)

            for (let index = 0; index < 8; index++) {
                productRef.current[index].value = "";
            }
            setFile(null);

        } catch (error) {
            toast.error(error?.message)
        } finally {
            setTimeout(() => {
                setUploadWait(false)
            }, 3000);
        }
    }

    return (
        <div className="">
            <motion.h1 initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2 }} className="text-xl px-4 mb-2 uppercase tracking-widest text-left text-green-500 rounded-full animate-tracking-in-expand">
                Add New Grocery Product                            </motion.h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 items-center ">

                <div className="flex flex-col items-center justify-center w-full">
                    <label
                        htmlFor="image"
                        className="cursor-pointer border-2 border-dashed border-green-200 dark:border-gray-700 transition rounded-2xl shadow-inner w-full h-80 flex flex-col items-center justify-center overflow-hidden"
                    >
                        <input
                            accept="image/*"
                            type="file"
                            id="image"
                            hidden
                            onChange={(e) => setFile(e.target.files[0])}
                        />
                        {file ? (
                            <img
                                src={URL.createObjectURL(file)}
                                alt="preview"
                                className="w-full h-72 object-cover rounded-2xl"
                            />
                        ) : (
                            <div className="flex flex-col items-center text-green-600">
                                <UploadCloud size={36} />
                                <p className="text-sm mt-2">Click to upload image</p>
                            </div>
                        )}
                    </label>
                </div>

                <motion.form
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    ref={productRef}
                    onSubmit={(e) => {
                        e.preventDefault();
                        setUploadWait(true)
                        onUploadProductHandler(file, productRef.current);
                    }}
                    className="w-full space-y-6"
                >
                    <div className="text-sm">
                        {/* Product Fields */}
                        <div className="flex flex-col gap-2 w-full">
                            {/* Name & Category */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
                                <div className="relative">
                                    <Tag className="absolute left-4 top-3 text-green-500" size={14} />
                                    <input
                                        id="product-name"
                                        type="text"
                                        name="name"
                                        placeholder="Product Name"
                                        required
                                        className="pl-9 pr-3 py-2 w-full border-2  border-green-200 dark:border-gray-700 rounded-lg text-gray-500 outline-none focus:border-green-500 transition"
                                    />
                                </div>

                                <div className="relative">
                                    <Tag className="absolute left-4 top-3 text-yellow-500" size={14} />
                                    <input
                                        id="category"
                                        name="category"
                                        placeholder="Category"
                                        className="pl-9 pr-3 py-2 w-full border-2  border-green-200 dark:border-gray-700  rounded-lg text-gray-500 outline-none focus:border-yellow-500 transition"
                                    />
                                </div>
                            </div>

                            {/* Price, Offer Price, Weight */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4">
                                <div className="relative">
                                    <DollarSign className="absolute left-4 top-3 text-green-500" size={14} />
                                    <input
                                        id="product-price"
                                        type="number"
                                        name="price"
                                        placeholder="Price"
                                        required
                                        className="pl-9 pr-3 py-2 w-full border-2  border-green-200 dark:border-gray-700 rounded-lg text-gray-500 outline-none focus:border-green-500 transition"
                                    />
                                </div>

                                <div className="relative">
                                    <DollarSign className="absolute left-4 top-3 text-yellow-500" size={14} />
                                    <input
                                        id="offer-price"
                                        type="number"
                                        name="offerPrice"
                                        placeholder="Offer Price"
                                        required
                                        className="pl-9 pr-3 py-2 w-full border-2  border-green-200 dark:border-gray-700 rounded-lg text-gray-500 outline-none focus:border-yellow-500 transition"
                                    />
                                </div>

                                <div className="relative">
                                    <Weight className="absolute left-4 top-3 text-orange-500" size={14} />
                                    <input
                                        id="weight"
                                        type="text"
                                        name="weight"
                                        placeholder="Weight"
                                        required
                                        className="pl-9 pr-3 py-2 w-full border-2  border-green-200 dark:border-gray-700 rounded-lg text-gray-500 outline-none focus:border-orange-500 transition"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
                                <div className="relative">
                                    <Package className="absolute left-4 top-3 text-yellow-500" size={14} />
                                    <input
                                        id="stock-quantity"
                                        type="number"
                                        name="stockCount"
                                        placeholder="Quantity"
                                        required
                                        className="pl-9 pr-3 py-2 w-full border-2  border-green-200 dark:border-gray-700 rounded-lg text-gray-500 outline-none focus:border-yellow-500 transition"
                                    />
                                </div>

                                <div className="relative">
                                    <Percent className="absolute left-4 top-3 text-orange-500" size={14} />
                                    <input
                                        id="tax"
                                        type="number"
                                        name="tax"
                                        placeholder="Tax"
                                        required
                                        className="pl-9 pr-3 py-2 w-full border-2  border-green-200 dark:border-gray-700 rounded-lg text-gray-500 outline-none focus:border-orange-500 transition"
                                    />
                                </div>
                            </div>

                            {/* Description */}
                            <div className="relative">
                                <FileText className="absolute left-4 top-3 text-green-500" size={14} />
                                <textarea
                                    id="product-description"
                                    name="description"
                                    rows={4}
                                    placeholder="Write a short description about your product..."
                                    className="pl-9 pr-3 py-2 w-full border-2  border-green-200 dark:border-gray-700 rounded-xl text-gray-500 outline-none focus:border-green-500 transition"
                                ></textarea>
                            </div>

                            {/* Submit Button */}
                            <motion.button
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.95 }}
                                type="submit"
                                disabled={uploadWait}
                                className={`self-start border-2 ${uploadWait ? "border-rose-600 hover:bg-rose-700" : "border-green-600 hover:bg-green-700"} text-gray-600 dark:text-white font-medium rounded-lg px-6 py-2 shadow-md transition cursor-pointer`}
                            >
                                {uploadWait ? "Please Wait" : "Add Grocery"}
                            </motion.button>
                        </div>
                    </div>
                </motion.form>
            </div>

        </div>
    );
};

export default SellerAddProduct