import { AnimatePresence, motion } from 'framer-motion';
import { BarChart3, LayoutDashboard, LogOut, Menu, Package, PlusCircle, Settings, ShoppingBag, Wallet } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

const SellerNavbarComponents = ({ seller, logout }) => {
    const [sellerMenu, setSellerMenu] = useState(false);

    useEffect(() => {
        const myclick = (event) => {
            if (event.key === "Escape") {
                setSellerMenu(false)
            };
        }
        window.addEventListener("keydown", myclick)
        return () => {
            window.removeEventListener("keydown", myclick)
        }
    }, [])

    const menuLinks = [
        { name: "Dashboard", path: "/seller/dashboard", icon: <LayoutDashboard size={18} /> },
        { name: "Add Product", path: "/seller/add-product", icon: <PlusCircle size={18} /> },
        { name: "All Products", path: "/seller/products", icon: <Package size={18} /> },
        { name: "All Orders", path: "/seller/seller-orders", icon: <ShoppingBag size={18} /> },
        { name: "All Transactions", path: "/seller/seller-transactions", icon: <Wallet size={18} /> },
        { name: "Sales Report", path: "/seller/sales-report", icon: <BarChart3 size={18} /> },
        { name: "Settings", path: "/seller/settings", icon: <Settings size={18} /> },
    ];


    return (
        <>
            <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                    setSellerMenu(prev => !prev);
                }}
                className="flex items-center border-2 border-green-300 dark:border-gray-900 gap-1 cursor-pointer bg-white dark:bg-gray-950 hover:bg-green-300 text-green-500 hover:text-white dark:text-white px-2 md:px-4 py-1 md:py-2 rounded-lg font-medium shadow relative duration-300"
            >
                <Menu className="w-5 h-5" />
                <span className="hidden md:inline">Menu</span>
            </motion.button>
            <AnimatePresence>
                {sellerMenu && (
                    <motion.div
                        key="menu"
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", stiffness: 90, damping: 15 }}
                        className=" fixed -right-3 top-0 min-h-screen bottom-0 w-[100%] sm:w-8/12 md:w-6/12 lg:w-4/12 bg-white dark:bg-gray-950 shadow-lg flex flex-col justify-between p-4 backdrop-blur-3xl"
                    >
                        <div className="absolute top-3 right-3">
                            <button
                                onClick={() => setSellerMenu(prev => !prev)}
                                className="p-1 text-xs px-2 cursor-pointer  rounded-lg border-2 border-green-200 text-gray-600 dark:text-white shadow hover:scale-110 transition"
                            >
                                Close
                            </button>
                        </div>

                        <div className="mt-2 flex flex-col gap-1 text-left">
                            <h2 className="uppercase tracking-widest text-gray-600 dark:text-white border-b border-gray-500 pb-1 mb-2">
                                Fresh Grocery <span className='block text-xs capitalize text-yellow-500 tracking-wide'>( Seller Panel )</span>
                            </h2>

                            {menuLinks.map((item, index) => (
                                <NavLink
                                    key={index}
                                    to={item.path}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-4 py-2 rounded-lg text-sm  border-2 border-gray-100 dark:border-gray-800  transition ${isActive
                                            ? "bg-green-200 dark:bg-gray-800 text-gray-600 dark:text-white border-green-300 shadow-md"
                                            : "text-green-500 hover:bg-green-100 dark:hover:bg-gray-700/10"
                                        }`
                                    }
                                >
                                    {item.icon}
                                    <span className='text-green-900 dark:text-white'>
                                        {item.name}
                                    </span>
                                </NavLink>
                            ))}
                        </div>

                        <div className="pt-3 text-left">
                            <div className="mb-2">
                                <h3 className="text-green-500 text-lg tracking-widest uppercase">{seller?.name}</h3>
                                <p className="text-sm text-gray-600">{seller?.email}</p>
                            </div>
                            <button
                                onClick={logout}
                                className="w-full flex items-center justify-center gap-2 bg-amber-500 text-white rounded-lg py-2 hover:bg-amber-600 active:scale-95 transition cursor-pointer"
                            >
                                <LogOut size={16} /> Logout
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

export default SellerNavbarComponents