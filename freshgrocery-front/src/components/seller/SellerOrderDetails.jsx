import { ArrowRight } from "lucide-react";
import React from "react";
import useOrderPay from "../../hooks/seller/useOrderPay";
import SellerStatusDropdown from "./SellerStatusDropdown";

const SellerOrderDetails = ({ seller, order }) => {

    const [isOpen, setIsOpen] = React.useState(false);
    const [selected, setSelected] = React.useState("Select");
    const payments = ["Cash", "Online"];
    const [wait, setWait] = React.useState(false);
    const paymentMutation = useOrderPay(setWait);

    const handleSelect = (country) => {
        setSelected(country);
        setIsOpen(false);
    };

    return (
        <div className="shadow pb-4 p-3 rounded-lg border-2 border-green-200 dark:border-gray-900 bg-white dark:bg-gray-950">
            <div className="flex justify-between items-center ">
                <h4 className="text-gray-800 text-xs md:text-sm capitalize dark:text-gray-200 mb-2 tracking-widest">
                    {seller.sellerName.toUpperCase()}
                </h4>
                <SellerStatusDropdown value={seller} order={order} />
            </div>

            <div className="space-y-1 mt-2">
                {seller.items.map((item) => (
                    <div
                        key={item.productId}
                        className="flex justify-between items-center gap-4 bg-green-50 dark:bg-gray-900/50 px-3 py-1 rounded-xl border-l-2 border-green-500"
                    >
                        <div className="flex  items-center gap-3">
                            <img
                                src={item.images}
                                alt={item.name}
                                className="w-10 h-10 rounded-md object-cover"
                            />
                            <div className="flex flex-col md:flex-row justify-center items-start md:items-center gap-0 md:gap-3">
                                <p className="font-medium text-gray-800 w-16 md:min-w-24 dark:text-gray-200">
                                    {item.name}
                                </p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Qty: {item.quantity}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col md:flex-row justify-center items-center text-right gap-0 md:gap-3">
                            <p className="font-semibold text-green-600 dark:text-green-400">
                                ₹{item.itemTotal.toFixed(2)}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                (₹{item.itemTaxAmount.toFixed(2)} Tax)
                            </p>
                        </div>
                    </div>
                ))}
            </div>


            <div className="bg-white dark:bg-gray-950 relative mt-3 p-2 px-4">

                <div className="text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center justify-between">
                        <p>Subtotal + Tax</p>
                        <div className="text-gray-600 dark:text-gray-400">
                            <p className="inline-block mr-3 text-green-600 dark:text-green-400 font-semibold">
                                ₹{seller.subTotal.toFixed(2)}{" "}
                            </p>
                            <p className="inline-block text-xs">
                                (₹{seller.taxAmount.toFixed(2)} tax)
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center justify-between">
                        <p>Total</p>
                        <p className="flex justify-between items-center text-green-700 dark:text-green-400 text-lg">
                            ₹{seller.sellerTotal.toFixed(2)}
                        </p>
                    </div>
                </div>

                {seller.status === "SHIPPED" &&
                    <div className="flex justify-between items-center">
                        <div className="flex justify-center flex-col w-44 text-sm relative">
                            <button type="button" onClick={() => setIsOpen(!isOpen)}
                                className="w-32 text-left px-4 pr-2 py-1 border-2 rounded bg-green-100 dark:bg-gray-950 text-gray-600 dark:text-gray-400 border-green-300 dark:border-gray-800 shadow-sm hover:bg-green-200 dark:hover:bg-gray-900 transition-all flex justify-between items-center duration-500  focus:outline-none"
                            >
                                <span>{selected}</span>
                                <ArrowRight className="inline-block pl-2" />
                            </button>

                            {isOpen && (
                                <ul className="absolute top-[100%] left-0 w-full bg-white dark:bg-gray-950 border border-gray-300 dark:border-green-500 rounded shadow-md mt-1 py-2">
                                    {payments.map((country) => (
                                        <li key={country} className="px-4 py-2 text-gray-800 dark:text-white  hover:bg-green-300  cursor-pointer" onClick={() => handleSelect(country)} >
                                            {country}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                        <button type="button"
                            disabled={wait}
                            onClick={async () => {
                                setWait(true);
                                await paymentMutation.mutateAsync({ orderId: order.id, type: selected })
                            }}
                            className={`px-4 w-24 text-center py-1 rounded-sm  text-white shadow-sm ${wait ? "bg-red-800  hover:bg-red-900 cursor-not-allowed" : "bg-green-800  hover:bg-green-900 cursor-pointer"} transition-all duration-500  focus:outline-none `}
                        >
                            {wait ? "Payment in process.." : "Pay"}
                        </button>

                    </div>
                }
            </div>
        </div>
    )
}

export default SellerOrderDetails