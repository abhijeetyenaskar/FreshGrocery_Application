import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { motion } from "framer-motion";

import { useEffect, useMemo, useState } from 'react';
import { getStatusBadge } from "../../components/NavlinksComponents";
import NoDataFoundComponent from "../../components/NoDataFoundComponent";
import PageLoading from "../../components/PageLoading";
import SellerOrderDetails from "../../components/seller/SellerOrderDetails";
import { useSeller } from "../../context/seller/SellerContext";



const SellerAllOrders = () => {

  const { sellerOrders, orderLoading } = useSeller();
  const [filterValue, setFilterValue] = useState("All");

  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const filterOrders = useMemo(() => {
    if (!sellerOrders) return [];

    if (filterValue !== "All") {
      return sellerOrders.filter(o => o.sellerOrders.status === filterValue);
    }

    return sellerOrders;
  }, [sellerOrders, filterValue]);

  const selectedOrder = useMemo(() => {
    return sellerOrders?.find(o => o.orderId === selectedOrderId);
  }, [sellerOrders, selectedOrderId]);


  return (
    <>
      {
        orderLoading ? <PageLoading title={"Orders Loading"} /> : filterOrders.length > 0 ? <>
          <div className="overflow-x-auto overflow-y-hidden">
            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className=" backdrop-blur-md rounded-xl shadow"
            >
              <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-between items-center mb-2"
              >
                <motion.h1 initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2 }} className="text-xl px-4 mb-2 uppercase tracking-widest text-left text-green-500 rounded-full animate-tracking-in-expand">
                  All Orders                            </motion.h1>


                <button className=" bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium shadow">
                  Export Orders
                </button>
              </motion.header>
              <div className="overflow-x-auto rounded-lg border-2 border-green-200 dark:border-gray-700">
                <table className="w-full text-nowrap  text-gray-950 dark:text-gray-200  text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-green-100 dark:bg-green-400 text-green-950">
                      <th className="py-3 px-4">Order ID</th>
                      <th className="py-3 px-4">Customer</th>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Total</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-5 text-center w-32">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filterOrders.map((order, index) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="hover:bg-green-300/20 dark:hover:bg-gray-900/30 transition-colors"
                      >
                        <td className="py-2 px-4 font-medium">ORD{order.orderId.substring(order.orderId.length - 5).toUpperCase()}</td>
                        <td className="py-2 px-4">{order.userName}</td>
                        <td className="py-2 px-4">{new Date(order.orderDate).toLocaleString("en-GB", {
                          year: 'numeric',
                          month: '2-digit',
                          day: '2-digit',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}</td>
                        <td className="py-2 px-4 text-green-500">₹{order.sellerOrderTotal}</td>
                        <td className="py-2 px-4">{getStatusBadge(order.sellerOrders.status)}</td>
                        <td className="py-2 px-4 text-right">
                          <button className="cursor-pointer text-sm bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-lg font-medium"
                            onClick={() => setSelectedOrderId(order.orderId)}
                          >
                            View Details
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <Dialog
                open={!!selectedOrder}
                onClose={() => setSelectedOrderId(null)}
                className="relative z-50 border bg-white border-white"
              >
                <div className="fixed inset-0 bg-white/50 dark:bg-black/40" aria-hidden="true" />
                <div className="fixed backdrop-blur-md inset-0 transition-all duration-1000 flex items-center justify-center p-4">
                  <DialogPanel className="relative w-full max-w-6xl rounded-2xl bg-white dark:bg-gray-950 border-2  border-green-200 dark:border-gray-800 shadow-xl p-6 overflow-y-auto max-h-[100vh]">
                    <DialogTitle className="text-xl text-green-700 dark:text-green-400 mb-4">
                      Order Details
                    </DialogTitle>
                    {selectedOrder && (
                      <div className="space-y-3">
                        <SellerOrderDetails key={selectedOrder?.sellerOrders.sellerId} seller={selectedOrder?.sellerOrders} order={{ payMethod: selectedOrder?.paymentMethod, id: selectedOrder?.orderId }} />
                      </div>
                    )}
                    <div className="mt-2 bg-white dark:bg-gray-950 px-4 py-2 rounded-lg border-2 border-green-200 dark:border-gray-800">
                      <h3 className="text-xl text-green-500">Delivery Address</h3>
                      <div className="text-sm text-gray-400">
                        <p className="text-lg text-green-700">{selectedOrder?.userName}</p>
                        <p>{selectedOrder?.address.street}, {selectedOrder?.address.city}, {selectedOrder?.address.state}.</p>
                        <p>Postal Code : {selectedOrder?.address.postal} | Contact : {selectedOrder?.address.phone}</p>
                      </div>
                    </div>


                    <div className="mt-6 flex justify-end gap-3">

                      {
                        (selectedOrder?.overallStatus === "DELIVERED" && selectedOrder?.paymentStatus === "PAID") &&
                        <button
                          className={`px-4 py-2 cursor-pointer bg-blue-200 dark:bg-blue-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-blue-300 dark:hover:bg-blue-600`}
                        >
                          Return
                        </button>
                      }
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
              </Dialog>
            </motion.section>
            <footer className="text-center mt-10 text-gray-600 text-sm">
              © {new Date().getFullYear()} FreshGrocery Seller Portal | Order Management
            </footer>
          </div>
        </>
          :
          <NoDataFoundComponent onBrowse={() => navigate("/seller/products")} title={"No Order Found"} subtitle={"No orders has been placed for you."} />
      }
    </>
  )
};
export default SellerAllOrders