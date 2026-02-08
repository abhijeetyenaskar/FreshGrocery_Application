import { useState } from "react";
import { useUpdateSellerOrders } from "../../hooks/orders/useUpdateSellerOrders";
import { formatStatus, STATUS_COLORS } from "../SellerStatus";

const SellerOrders = ({ seller, oId }) => {
    const [wait, setWait] = useState(false);
    const orderMutation = useUpdateSellerOrders(setWait);

    const updateSellerOrderStatus = async (selId, ordId, status) => {
        try {
            if (selId !== null && ordId !== null && seller.status !== status) {
                await orderMutation.mutateAsync({ sellerId: selId, orderId: ordId, status })
            }
        } catch (error) {
            setWait(false)
        }
    }

    return (
        <div className="border-2 dark:border-gray-900 pb-4 border-gray-500 p-3 rounded-lg bg-white dark:bg-gray-950">
            <div className="flex justify-between items-center ">

                <h4 className="text-gray-800 dark:text-gray-200 mb-2">
                    Seller : <span className={"text-amber-400"}>{seller.sellerName.toUpperCase()}</span>
                </h4>
                <p className={`text-gray-300 tracking-widest ${STATUS_COLORS[seller.status]}`}>
                    {formatStatus(seller.status)}
                </p>
            </div>

            <div className="space-y-1">
                {seller.items.map((item) => (
                    <div
                        key={item.productId}
                        className="flex justify-between items-center gap-4 bg-gray-50 dark:bg-gray-950 px-3 py-1 rounded-xl border-2 dark:border-gray-900 border-gray-500 "
                    >
                        <div className="flex items-center gap-3">
                            <img
                                src={item.images}
                                alt={item.name}
                                className="w-10 h-10 rounded-md object-cover"
                            />
                            <div className="flex justify-center items-center gap-3">
                                <p className="font-medium text-gray-800 min-w-24 dark:text-gray-200">
                                    {item.name}
                                </p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Qty: {item.quantity}
                                </p>
                            </div>
                        </div>
                        <div className="flex justify-center items-center text-right gap-3">
                            <p className="text-green-600 dark:text-green-400">
                                ₹{item.itemTotal.toFixed(2)}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                (₹{item.itemTaxAmount.toFixed(2)} Tax)
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex justify-between items-center text-sm mt-3 text-gray-600 dark:text-gray-400">
                <div className="">
                    <span>Seller Total : </span>
                    <span className="font-semibold text-green-600 dark:text-green-400">
                        ₹ {seller.sellerTotal.toFixed(2)}
                    </span>
                </div>

                <div className="">

                    {["PENDING", "CONFIRMED", "PROCESSING"].includes(seller.status) ?
                        <button
                            onClick={() => {
                                setWait(true);
                                updateSellerOrderStatus(seller.sellerId, oId, "CANCELLED");
                            }}
                            disabled={wait || seller.status === "CANCELLED"}
                            className={`px-4 py-2 ${wait || seller.status === "CANCELLED" ? "cursor-not-allowed" : "cursor-pointer"}  text-red-500  dark:text-gray-200 rounded-lg hover:bg-red-400 dark:hover:bg-red-600 hover:text-white dark:active:bg-red-800 border-2 border-red-400 dark:border-red-500`}
                        >
                            Cancel Order
                        </button> : ["DELIVERED"].includes(seller.status) && <button
                            onClick={() => {
                                setWait(true);
                                updateSellerOrderStatus(seller.sellerId, oId, "RETURN_REQUESTED");
                            }}
                            disabled={wait || seller.status === "RETURN_REQUESTED"}
                            className={`px-4 py-2 ${wait || seller.status === "CANCELLED" ? "cursor-not-allowed" : "cursor-pointer"} border-2 border-blue-200 dark:border-blue-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-blue-300 dark:hover:bg-blue-600 active:scale-[0.98] dark:active:bg-blue-800`}
                        >
                            Return Order
                        </button>
                    }
                </div>

            </div>

        </div>
    )
}

export default SellerOrders