import React from "react";
import { motion } from "framer-motion";
import {
  ShoppingCart,
  CreditCard,
  Truck,
  XCircle,
  User,
  HelpCircle,
  PhoneCall,
  Mail,
} from "lucide-react";

const Help = () => {
  const sections = [
    {
      title: "Ordering Grocery",
      icon: <ShoppingCart className="text-green-600 w-6 h-6" />,
      points: [
        "Browse Grocery: Use the search bar or filters to find your favorite category and products.",
        "Add to Cart: Select your items and customize them if needed (spice level, add-ons, etc.).",
        "Checkout: Review your cart, add delivery details, and proceed to payment.",
      ],
    },
    {
      title: "Payments",
      icon: <CreditCard className="text-green-600 w-6 h-6" />,
      points: [
        "Available Payment Methods: UPI, Credit/Debit Card, Net Banking, and Cash on Delivery (COD).",
        "Failed Payments: If money is deducted but the order isn’t confirmed, it will be automatically refunded within 3–5 business days.",
        "Secure Transactions: We use encrypted gateways to keep your payment safe.",
      ],
    },
    {
      title: "Order Tracking",
      icon: <Truck className="text-green-600 w-6 h-6" />,
      points: [
        "Live Status: After placing an order, you can track the status in My Orders.",
        "Stages: Confirmed → Being Prepared → Out for Delivery → Delivered.",
      ],
    },
    {
      title: "Cancelling Orders",
      icon: <XCircle className="text-green-600 w-6 h-6" />,
      points: [
        "Orders can be cancelled before preparation starts.",
        "Once the packing starts, cancellation is not possible.",
        "Refunds for prepaid orders will be processed within 3–5 working days.",
      ],
    },
    {
      title: "Delivery",
      icon: <Truck className="text-green-600 w-6 h-6" />,
      points: [
        "Delivery Time: Displayed before checkout based on location and speed.",
        "Delivery Charges: May apply depending on seller distance and order size.",
        "Contact Rider: Available in order details once the delivery is on the way.",
      ],
    },
    {
      title: "Account & Login",
      icon: <User className="text-green-600 w-6 h-6" />,
      points: [
        "Forgot your password? Use the Forgot Password option on the login screen.",
        "To change your phone number or email, go to Profile Settings.",
      ],
    },
    {
      title: "Common Issues",
      icon: <HelpCircle className="text-green-600 w-6 h-6" />,
      points: [
        "Can't log in: Reset password or check your internet connection.",
        "Order not delivered: Contact support via the 'Help with this Order' button.",
        "App not loading: Clear cache or reinstall the app.",
      ],
    },
  ];

  return (
    <section>
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl py-6 px-3 sm:py-8 sm:px-5 text-justify backdrop-blur-md"
      >
        <h2 className="text-3xl tracking-widest uppercase text-center text-gray-700 border-b pb-3 mb-5">
          Help & Support — FreshGrocery
        </h2>

        <div className="text-center text-gray-500 text-sm sm:text-base mb-8">
          <p className="text-2xl text-green-500 font-medium mb-1">
            Welcome to FreshGrocery Help Center
          </p>
          <p>We’re here to ensure your grocery ordering experience is smooth and satisfying.</p>
          <p>If you have questions, you’ll likely find the answers here below.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {sections.map((sec, idx) => (
            <motion.div
              key={idx}
              className="p-4 rounded-xl border-2 text-sm border-green-300 dark:border-gray-900 bg-green-50 dark:bg-gray-950 shadow hover:shadow-md transition-all"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 mb-2">
                {sec.icon}
                <h3 className="text-xl text-gray-700 dark:text-gray-200">{sec.title}</h3>
              </div>
              <ul className="space-y-1 text-gray-500 dark:text-gray-400 text-sm">
                {sec.points.map((p, i) => (
                  <li key={i}>{i + 1}. {p}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-3 p-5 rounded-xl bg-gray-50 dark:bg-gray-950 border-2 border-gray-400 shadow-inner"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <PhoneCall className="w-6 h-6" /> Contact Support
          </h3>
          <ul className="text-gray-400 text-sm space-y-1">
            <li>
              <Mail className="inline w-4 h-4 mr-1 text-gray-600" /> Email : {" "}
              <span className="font-medium">support@freshgrocery.com</span>
            </li>
            <li>
              <PhoneCall className="inline w-4 h-4 mr-1 text-gray-600" /> Phone : {" "}
              <span className="font-medium">+91 98765 43210</span>
            </li>
            <li>💬 Live Chat : Available <span className="font-semibold">9 AM – 10 PM</span></li>
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Help;
