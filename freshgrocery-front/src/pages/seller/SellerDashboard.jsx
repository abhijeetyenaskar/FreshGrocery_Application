import { motion } from "framer-motion";
import { BarChart3, Package, ShoppingCart } from "lucide-react";
import { useMemo } from 'react';
import { useAuth } from "../../context/AuthContext";
import { useSeller } from "../../context/seller/SellerContext";
import { getStatusBadge } from "../../components/NavlinksComponents";
import { STATUS_COLORS } from "../../components/SellerStatus";

const SellerDashboard = () => {

  const { navigate } = useAuth()
  const { sellerProducts, sellerProductLoading, sellerOrders = [], orderLoading } =
    useSeller();

  const totalRevenue = useMemo(() => {
    return sellerOrders.filter(order => order.sellerOrders.paymentStatus === "PAID" && order.sellerOrders.status === "DELIVERED").map(item => item.sellerOrderTotal).reduce((a, b) => a + b, 0);
  }, [orderLoading])

  return (
    <>
      <section className=" flex-1 grid grid-cols-1 lg:grid-cols-3 gap-3">
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-white/80  flex lg:block justify-between items-center backdrop-blur-sm rounded-xl p-5 shadow hover:shadow-md border-2  dark:bg-gray-950 dark:border-gray-900 border-green-200"
        >
          <div className="flex items-center gap-3">
            <Package className="w-8 md:w-10 h-8 md:h-10 text-green-600" />
            <div>
              <h2 className="text-sm md:text-lg text-green-500 text-left uppercase tracking-widest">Products</h2>
              <p className="text-gray-400 text-xs">Manage all your grocery items</p>
            </div>
          </div>
          <div className="mt-4 text-right text-3xl font-bold text-green-700">
            {
              sellerProductLoading ? <span className="w-5 h-5 rounded-full border-b border-green-500 animate-spin"></span> :
                sellerProducts?.length
            }

          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-white flex lg:block justify-between items-center  backdrop-blur-sm rounded-xl p-5 shadow hover:shadow-md border-2 border-yellow-200 dark:bg-gray-950 dark:border-gray-900" 
        >
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-8 md:w-10 h-8 md:h-10 text-yellow-600" />
            <div>
              <h2 className="text-sm md:text-lg text-left text-yellow-500 uppercase tracking-widest">Orders</h2>
              <p className="text-gray-400 text-xs">View recent customer orders</p>
            </div>
          </div>
          <div className="mt-4 text-3xl text-right font-bold text-yellow-500">
            {
              orderLoading ? <span className="w-5 h-5 rounded-full border-b border-yellow-500 animate-spin"></span> :
                sellerOrders?.length
            }
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-white dark:bg-gray-950 flex lg:block justify-between items-center  backdrop-blur-sm rounded-xl p-5 shadow hover:shadow-md border-2 border-orange-200 dark:border-gray-900"
        >
          <div className="flex items-center gap-3">
            <BarChart3 className="w-8 md:w-10 h-8 md:h-10 text-orange-600" />
            <div>
              <h2 className="text-sm md:text-lg text-left uppercase tracking-widest text-orange-500">Revenue</h2>
              <p className="text-gray-400 text-xs">Track your earnings</p>
            </div>
          </div>
          <div className="mt-4 text-3xl text-right font-bold text-orange-500">₹ {
            orderLoading ? <span className="w-5 h-5 rounded-full border-b border-orange-500 animate-spin"></span> : totalRevenue}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 dark:bg-gray-950 bg-white  backdrop-blur-md p-2 px-6 rounded-xl shadow border-2 border-green-200 dark:border-gray-800"
        >
          <h2 className="text-lg text-green-500 mb-1 text-left tracking-widest uppercase">Recent Orders</h2>
          <div className="overflow-x-auto">
            <div className="w-full text-left text-sm">

              {sellerOrders.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate)).slice(0, 6).map((order, index) => (
                <div key={index} className={`flex justify-between items-center text-gray-400 text-xs border-2 dark:border-gray-900 border-green-200 rounded-lg mb-1 p-0.5 px-2`}>
                  <div className="text-left">
                    <p className={`text-xs ${STATUS_COLORS[order?.sellerOrders.status]}`}>ORD#{order.orderId.substring(order.orderId.length - 5).toUpperCase()}</p>
                    <p className=""><span className="inline-block">Qty </span> : {order.sellerOrders.items.map(j => j.quantity).reduce((a, b) => a + b, 0)}</p>
                  </div>
                  <p className={`${STATUS_COLORS[order?.sellerOrders.status]}`}>₹ {order.sellerOrderTotal}</p>
                  <p className={`text-right w-8 md:w-36 `}>
                    {getStatusBadge(order.sellerOrders.status)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="dark:bg-gray-950 bg-white backdrop-blur-md p-2 px-6 rounded-xl shadow border-2 border-green-200 dark:border-gray-800"
        >
          <h2 className="text-lg text-green-400 dark:text-white mb-1 tracking-widest uppercase">Quick Actions</h2>
          <div className="space-y-2">
            <button className="w-full border-2 border-green-600 hover:bg-green-500 text-green-500 hover:text-white dark:text-white px-4 py-2 rounded-lg" onClick={() => navigate("/seller/add-product")}>
              Add New Product
            </button>
            <button className="w-full border-2 border-yellow-500 hover:bg-yellow-500 text-yellow-500 hover:text-white dark:text-white px-4 py-2 rounded-lg font-medium" onClick={() => navigate("/seller/seller-orders")}>
              View All Orders
            </button>
            <button className="w-full border-2 border-orange-500 hover:bg-orange-500 text-orange-500 hover:text-white dark:text-white px-4 py-2 rounded-lg font-medium" onClick={() => navigate("/seller/sales-report")}>
              Sales Report
            </button>
          </div>
        </motion.div>
      </section>

      <footer className="text-center mt-1 py-2  text-gray-600 dark:text-gray-400 text-sm">
        © {new Date().getFullYear()} FreshGrocery Seller Portal
      </footer>
    </>

  )
}

export default SellerDashboard