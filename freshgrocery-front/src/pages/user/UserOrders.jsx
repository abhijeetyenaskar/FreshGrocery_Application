import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { motion } from "framer-motion";
import { Smile } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import PageLoading from "../../components/PageLoading";
import { formatStatus, STATUS_COLORS } from "../../components/SellerStatus";
import SellerOrders from "../../components/user/SellerOrders";
import { useUser } from "../../context/user/UserContext";
import { useAuth } from "../../context/AuthContext";
import NoDataFoundComponent from "../../components/NoDataFoundComponent";

export default function UserOrders() {
  const { navigate } = useAuth();
  const { orders, orderLoading } = useUser();
  const [filterValue, setFilterValue] = useState("All");
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const filterOrders = useMemo(() => {
    if (!orders) return [];
    if (filterValue !== "All") {
      return orders.filter(o => o.sellerOrders.status === filterValue);
    }
    return orders;
  }, [orders, filterValue]);

  const selectedOrder = useMemo(() => {
    return orders?.find(o => o.orderId === selectedOrderId);
  }, [orders, selectedOrderId]);



  return (
    <>
      <div className="space-y-4" >
        {orderLoading ? <PageLoading title={"Orders Loading"} /> : filterOrders.length > 0 ?
          <div className="">
            <motion.h1 initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2 }} className="text-xl px-4 mb-2 uppercase tracking-widest text-left text-green-500 rounded-full animate-tracking-in-expand">
              My Orders
            </motion.h1>


            {filterOrders.map((order, index) => (
              <motion.button
                key={order.orderId}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: (index * 2) / 10 }}
                onClick={() => setSelectedOrderId(order.orderId)}
                className="px-4 py-2 w-full rounded-xl transition-all duration-300 mb-2 cursor-pointer border-2 dark:border-gray-900 border-green-200 bg-white dark:bg-gray-950 shadow-sm flex justify-between items-center relative hover:dark:bg-gray-900/20 text-xs"
              >
                <div className="flex flex-col items-start w-40">
                  <p className={`text-gray-500 `}>
                    #ORD<span className={`${STATUS_COLORS[order.overallStatus]}`}>{order.orderId?.substring(order.orderId.length - 5).toUpperCase()}</span>
                  </p>
                  <p className={` text-gray-600 ${STATUS_COLORS[order.overallStatus]} transition-all duration-300 py-0.5 uppercase text-[14px]`}>{formatStatus(order.overallStatus.toLowerCase())}</p>
                </div>

                <div className="">
                  <p className="text-gray-800 dark:text-gray-200">
                    {new Date(order.orderDate || Date.now()).toLocaleString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className={` text-green-600 dark:text-green-400 ${STATUS_COLORS[order.overallStatus]}`}>
                    ₹{order.grandTotal.toFixed(2)}
                  </p>
                  <p className="text-green-500">Incl. Tax - ₹{order.totalTax.toFixed(2)}</p>

                </div>
              </motion.button>
            ))}
          </div>
          : <NoDataFoundComponent onBrowse={() => { navigate("/products") }} title={"No Order Found"} subtitle={"Looks like you haven’t placed any grocery orders yet. Start shopping fresh fruits, vegetables, and daily essentials now!"} />}
      </div>

      < Dialog
        open={!!selectedOrder
        }
        onClose={() => setSelectedOrderId(null)}
        className="relative z-50 border bg-white"
      >
        <div className="fixed inset-0 bg-black/40" aria-hidden="true" />
        <div className="fixed backdrop-blur-md inset-0 transition-all duration-1000 flex items-center justify-center p-4">
          <DialogPanel autoSave="true" className="w-full max-w-6xl rounded-2xl bg-white dark:bg-gray-950  shadow-xl p-6 overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center">

              <DialogTitle className="text-2xl text-green-700 dark:text-green-400 mb-2">
                Order Details
              </DialogTitle>

              <div className="flex justify-end items-center gap-3 ">
                <p className="text-green-700 dark:text-green-400 text-lg">
                  ₹ {selectedOrder?.grandTotal.toFixed(2)}
                </p>
                <div className="flex flex-col justify-center items-center text-xs">
                  <p className="text-amber-600 dark:text-amber-400">
                    ₹ {selectedOrder?.totalAmount.toFixed(2)}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    Incl. Tax <span className="text-amber-400">₹ {selectedOrder?.totalTax.toFixed(2)}</span>
                  </p>
                </div>
              </div>
            </div>

            {selectedOrder && (
              <>
                <div className="space-y-3">
                  {selectedOrder.sellerOrders.map((seller) => (
                    <SellerOrders key={seller.sellerId} seller={seller} oId={selectedOrder?.orderId} />
                  ))}

                </div>

                <div className="mt-2 bg-white dark:bg-gray-950 px-4 py-2 rounded-lg border-2 border-gray-500 dark:border-gray-900">
                  <h3 className="text-xl text-green-500">Delivery Address</h3>
                  <div className="text-sm text-gray-400">
                    <p className="text-lg text-green-700 dark:text-gray-300">{selectedOrder?.userName}</p>
                    <p>{selectedOrder.address?.street}, {selectedOrder.address?.city}, {selectedOrder.address?.state}.</p>
                    <p>Postal Code : {selectedOrder.address?.postal} | Contact : {selectedOrder.address?.phone}</p>
                  </div>
                </div>
              </>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setSelectedOrderId(null)}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
              >
                Close
              </button>
            </div>
            <p className="text-xs text-center text-gray-500"><b>Important : </b> Return of Goods is acceptable within <span className="text-green-500">24Hrs</span> after Delivered</p>
          </DialogPanel>
        </div>
      </Dialog >
    </>
  );
}
