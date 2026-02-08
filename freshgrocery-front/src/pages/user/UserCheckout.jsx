import { motion } from "framer-motion";
import { CreditCard, MapPin, ShoppingBag } from "lucide-react";
import { useRef, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useApplication } from "../../context/application/ApplicationContext";
import { useSubmitOrder } from "../../hooks/orders/userSubmitOrder";

export default function UserCheckout() {
    const { user } = useAuth();
    const { navigate, cartData } = useApplication();
    const [payment, setPayment] = useState("COD");
    const mutation = useSubmitOrder();
    const deliveryRef = useRef();

    const { totalCartAmount = 0 } = cartData;

    const checkoutHandler = async (paymentSt, delivery) => {
        if (!user && !user?.role === "USER") {
            navigate("/auth/login");
        }
        const orderDetails = {
            "street": delivery.current[0].value,
            "city": delivery.current[1].value,
            "state": delivery.current[2].value,
            "postal": delivery.current[4].value,
            "phone": delivery.current[3].value,
            "paymentMethod": paymentSt,
        };
        await mutation.mutateAsync(orderDetails);
    }


    return (!cartData || !cartData.cartSessionBySeller?.length) ?
        <div className="flex flex-col items-center justify-center h-[70vh] text-center">
            <ShoppingBag className="text-amber-500 w-16 h-16 mb-4" />
            <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200">
                Your cart is empty
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
                Add some fresh items before checkout.
            </p>
            <button
                onClick={() => navigate("/products")}
                className="mt-4 px-5 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
            >
                Browse Products
            </button>
        </div>
        : <div>
            <div className="my-4 text-left">
                <motion.h1 initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2 }} className="text-xl uppercase tracking-widest text-left mb-1 text-green-500 rounded-full animate-tracking-in-expand">
                    Cart Checkout
                </motion.h1>
                <p className="text-gray-500 dark:text-gray-400">
                    Confirm your order details below
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="lg:col-span-2  bg-white dark:bg-gray-950 border-2 border-green-200 dark:border-gray-900 p-6 rounded-2xl shadow-md"
                >
                    <h2 className="tracking-widest uppercase text-gray-800 dark:text-gray-100 flex items-center gap-2 mb-4">
                        <MapPin className="text-green-500" /> Delivery Address
                    </h2>

                    <form ref={deliveryRef} className="space-y-2">
                        <input
                            type="text"
                            name="street"
                            required
                            placeholder="Street Address"
                            className="w-full p-3 rounded-lg border-2 border-green-200 dark:border-gray-900 dark:bg-gray-950 text-gray-950  dark:text-white"
                        />
                        <div className="grid grid-cols-2 gap-2">
                            <input
                                type="text"
                                name="city"
                                required
                                placeholder="City"
                                className="p-3 rounded-lg border-2 border-green-200 dark:border-gray-900 dark:bg-gray-950 text-gray-950  dark:text-white"
                            />
                            <input
                                type="text"
                                name="state"
                                required
                                placeholder="State"
                                className="p-3 rounded-lg border-2 border-green-200 dark:border-gray-900 dark:bg-gray-950 text-gray-950  dark:text-white"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <input
                                type="text"
                                name="phone"
                                required
                                placeholder="Phone Number"
                                className="p-3 rounded-lg border-2 border-green-200 dark:border-gray-900 dark:bg-gray-950 text-gray-950  dark:text-white"
                            />
                            <input
                                type="text"
                                name="postal"
                                required
                                placeholder="Postal Code"
                                className="p-3 rounded-lg border-2 border-green-200 dark:border-gray-900 dark:bg-gray-950 text-gray-950  dark:text-white"
                            />
                        </div>
                    </form>
                </motion.div>

                <div className="space-y-3">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="bg-white dark:bg-gray-950 border-2 border-green-200 dark:border-gray-900 p-6 rounded-2xl shadow-md"
                    >
                        <h2 className="tracking-widest uppercase text-gray-800 dark:text-gray-100 flex items-center gap-2 mb-4">
                            <CreditCard className="text-green-500" /> Payment Method
                        </h2>

                        <form className="space-y-3">
                            <label className="flex items-center gap-3">
                                <input type="radio" name="payment" value="RAZOR" onChange={(e) => setPayment(e.target.value)} disabled className="peer accent-green-600" required />
                                <span className="text-gray-700 dark:text-gray-300">RazorPay Payment </span>
                                <span className={`hidden peer-disabled:text-red-500 peer-disabled:block`}>No Available</span>
                            </label>
                            <label className="flex items-center gap-3">
                                <input type="radio" name="payment" value="STRIPE" onChange={(e) => setPayment(e.target.value)} disabled className="peer accent-green-600" required />
                                <span className="text-gray-700 dark:text-gray-300">Stripe Payment</span>
                                <span className={`hidden peer-disabled:text-red-500 peer-disabled:block`}>No Available</span>
                            </label>
                            <label className="flex items-center gap-3">
                                <input type="radio" name="payment" value="COD" onChange={(e) => setPayment(e.target.value)} className="accent-green-600" required />
                                <span className="text-gray-700 dark:text-gray-300">Cash on Delivery (COD)</span>
                            </label>
                        </form>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                        className="bg-white dark:bg-gray-950 border-2 border-green-200 dark:border-gray-900 p-6 rounded-2xl shadow-md h-fit"
                    >
                        <h2 className="tracking-widest uppercase text-gray-800 dark:text-gray-100 mb-4">
                            Order Summary
                        </h2>

                        <div className="space-y-2 text-gray-700 dark:text-gray-300">
                            <div className="flex justify-between">
                                <span>Subtotal:</span>
                                <span>₹{totalCartAmount.totalAmount.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Tax:</span>
                                <span>₹{totalCartAmount.totalTax.toFixed(2)}</span>
                            </div>
                            <div className="border-t border-gray-200 dark:border-gray-700 mt-2 pt-2 flex justify-between font-semibold">
                                <span>Total:</span>
                                <span className="text-green-600 dark:text-green-400">
                                    ₹{totalCartAmount.total.toFixed(2)}
                                </span>
                            </div>
                        </div>

                        <button
                            disabled={!cartData.cartSessionBySeller?.length > 0}
                            onClick={() => {
                                checkoutHandler(payment, deliveryRef);
                            }}
                            className="cursor-pointer w-full mt-6 py-3 border-2 border-green-600 hover:bg-green-700 text-green-500 hover:text-white rounded-xl transition"
                        >
                            Confirm Order
                        </button>
                    </motion.div>
                </div>

            </div>
        </div>
}
