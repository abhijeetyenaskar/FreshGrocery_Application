import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import NoDataFoundComponent from "../../components/NoDataFoundComponent";
import PageLoading from "../../components/PageLoading";
import SellerProductCard from "../../components/seller/SellerProductCard";
import { useSeller } from "../../context/seller/SellerContext";


const SellerAllProducts = () => {

  const { sellerProducts, sellerProductLoading } = useSeller();
  const [searchProduct, setSearchProduct] = useState("")

  const filteredProducts = useMemo(() => {
    if (!sellerProducts) return [];

    if (searchProduct !== "") {
      return sellerProducts?.filter((item) =>
        item?.name.toLowerCase().includes(searchProduct.toLowerCase()) ||
        item?.category.toLowerCase().includes(searchProduct.toLowerCase()) ||
        item?.description.toString().toLowerCase().includes(searchProduct.toLowerCase())
      );
    }
    return sellerProducts;
  }, [sellerProducts, searchProduct]);

  return <div className="">

    {/* Products Grid */}
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className=""
    >
      {sellerProductLoading ? <PageLoading title={"Seller Product Loading"} /> :
        <div className="">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className=" flex flex-col sm:flex-row sm:items-center sm:justify-between pb-3"
          >
            <motion.h1 initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2 }} className="text-xl px-4 uppercase tracking-widest text-left text-green-500 rounded-full animate-tracking-in-expand">
              All Products
            </motion.h1>

            <div className="relative mt-2 sm:mt-0 z-50">
              <div className="w-full md:w-96  flex items-center bg-white dark:bg-gray-950 border border-green-200 rounded-full px-3 shadow-sm">
                <Search size={18} className="text-green-700 mr-2" />
                <input
                  type="text"
                  placeholder="Search product..."
                  className="w-full h-8 px-1 bg-transparent outline-none text-sm text-gray-500"
                  value={searchProduct}
                  onChange={(e) => setSearchProduct(e.target.value)}
                />
              </div>
              <motion.button
                initial={{ x: 5, opacity: 0 }}
                animate={{ x: searchProduct.length > 0 ? 0 : 5, opacity: searchProduct.length > 0 ? 1 : 0 }}
                transition={{ duration: 0.6, ease: "linear" }}
                className="absolute top-1 bottom-1 right-1 text-green-600 px-3 py-1 rounded-full hover:bg-slate-50 cursor-pointer transition active:scale-95" onClick={(e) => {
                  setSearchProduct("");
                }}>
                <X size={16} />
              </motion.button>
            </div>
          </motion.div>
          {
            filteredProducts.length > 0 ?
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                {filteredProducts.map((product, index) => (
                  <SellerProductCard key={index} product={product} delay={index} />
                ))}
              </div>
              : <NoDataFoundComponent onBrowse={() => { }} title={"No Product Found"} subtitle={"You have no product with Filter."} />
          }
        </div>

      }    </motion.div>
  </div>
}

export default SellerAllProducts