import { motion } from "framer-motion";
import { ArrowRight, Leaf, ThumbsUp, Truck } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function FreshGroceryIntroductionPage() {
  const navigate = useNavigate();
  return (
    <div className="relative w-full min-h-screen bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-950 transition-colors duration-500">

      <section className="relative w-full overflow-hidden bg-green-100 dark:bg-gray-800">

        <div className=" relative z-10 flex flex-col items-center justify-center py-32 min-h-screen text-center text-green-900 dark:text-green-50 px-4 bg-[linear-gradient(to_bottom,rgba(255,255,255,1),rgb(220,252,231,0.7),rgb(220,252,231)),url('/hero-light.png')] dark:bg-[linear-gradient(to_bottom,rgb(3,7,18),rgba(3,7,18,0.9),rgb(3,7,18)),url('/hero-dark.png')] bg-center bg-contain bg-no-repeat">

          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-6 relative"
          >
            Welcome to <span className="text-green-600 dark:text-green-400">FreshGrocery</span>
          </motion.h1>
          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="max-w-2xl text-lg md:text-xl text-green-800 dark:text-green-200"
          >
            FreshGrocery brings farm-fresh products straight to your doorstep —
            where health meets convenience.
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring" }}
            className="mt-8 bg-rose-600 text-white px-12  py-3 rounded-xl cursor-pointer text-lg shadow hover:bg-green-700 dark:hover:bg-green-500 active:bg-amber-500"
            onClick={() => navigate("/products")}
          >
            Browse Fresh Grocery
            <ArrowRight className="inline-block pl-2" />
          </motion.button>
        </div>
      </section>

      <section className="py-20 px-6 md:px-20 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl text-green-800 dark:text-rose-300 mb-8"
        >
          Why Choose FreshGrocery?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-3xl mx-auto text-lg text-gray-700 dark:text-gray-300 leading-relaxed"
        >
          At FreshGrocery, we believe healthy living starts with what you eat.
          That’s why we connect you with local farmers and suppliers to ensure
          every product you buy is fresh, organic, and chemical-free.
        </motion.p>
      </section>

      <section className="py-20 bg-green-50 dark:bg-gray-900 transition-colors">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          {[
            {
              icon: <Leaf className="w-10 h-10 text-green-600 dark:text-green-400" />,
              title: <h3 className="text-xl font-semibold text-green-800 dark:text-green-300 mb-2">100% Organic</h3>,
              desc: "We deliver products that are grown naturally without harmful pesticides.",
            },
            {
              icon: <Truck className="w-10 h-10 text-amber-600 dark:text-amber-400" />,
              title: <h3 className="text-xl font-semibold text-amber-800 dark:text-amber-300 mb-2">Fast Delivery</h3>,
              desc: "From farm to your home in hours — ensuring ultimate freshness.",
            },
            {
              icon: <ThumbsUp className="w-10 h-10 text-rose-600 dark:text-rose-400" />,
              title: <h3 className="text-xl font-semibold text-rose-800 dark:text-rose-300 mb-2">Trusted Quality</h3>,
              desc: "Our farmers and suppliers are handpicked and verified for quality assurance.",
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="bg-white  dark:bg-gray-950 border-4 border-gray-100 dark:border-gray-800 rounded-2xl p-8 shadow hover:shadow-lg transition duration-300"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              {item.title}
              <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 md:px-20 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl text-amber-800 dark:text-amber-300 mb-10"
        >
          What Our Customers Say
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              name: "Anjali Verma",
              text: "I love FreshGrocery! Everything is so fresh and delivered on time. Highly recommend it!",
            },
            {
              name: "Rahul Mehta",
              text: "Their organic section is amazing. I can finally trust what I eat every day!",
            },
            {
              name: "Sneha Kapoor",
              text: "Fast delivery, friendly service, and great quality — all in one place!",
            },
          ].map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="bg-white dark:bg-gray-900 border-4 border-gray-100 dark:border-gray-800 p-6 rounded-2xl shadow-md"
            >
              <p className="text-gray-700 dark:text-gray-300 italic mb-4">
                “{review.text}”
              </p>
              <h4 className="text-amber-700 dark:text-amber-400">
                {review.name}
              </h4>
              <p className="text-gray-500">Customer</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-green-600 dark:bg-green-700 py-16 text-center text-white transition-colors">
        <motion.h2
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-6"
        >
          Start Your Healthy Journey Today!
        </motion.h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-green-700 dark:bg-gray-950 dark:text-green-300 px-6 py-3 rounded-xl shadow hover:bg-green-100 dark:hover:bg-gray-900"
          onClick={() => navigate("/products")}

        >
          Explore Products
        </motion.button>
      </section>

      <footer className="py-6 bg-green-800 dark:bg-gray-950 text-center text-white">
        <div className="mx-auto mb-2 bg-[url('/logo-dark.png')] w-36 h-20 bg-contain bg-center bg-no-repeat">

        </div>
        <p className="mt-2 text-gray-950 dark:text-gray-500 text-sm md:text-base w-[90%] md:w-[70%] mx-auto leading-relaxed">
          Farm-fresh fruits, organic veggies, and pantry essentials delivered
          from local sellers to your doorstep — same day. Save time, eat
          fresh, and support your local community.
        </p>
        <p className="text-sm text-green-200 dark:text-green-400 mt-2">
          © {new Date().getFullYear()} FreshGrocery — All rights reserved.
        </p>
      </footer>
    </div>
  );
}
