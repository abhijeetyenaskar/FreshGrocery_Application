import { HelpCircle, ListOrdered, LogOut, Menu, Settings, ShoppingCart, Wallet } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { FaCartShopping } from 'react-icons/fa6'
import { NavLink } from 'react-router-dom'
import { useApplication } from '../../context/application/ApplicationContext'

const UserNavbarComponents = ({ user, logout }) => {
    const [userMenu, setUserMenu] = useState(false);
    const { cart } = useApplication();

    const menuLinks = [
        { name: "Cart", path: "/user/cart", icon: <ShoppingCart size={18} /> },
        { name: "My Orders", path: "/user/orders", icon: <ListOrdered size={18} /> },
        { name: "All Transactions", path: "/user/transactions", icon: <Wallet size={18} /> },
        { name: "Settings", path: "/user/settings", icon: <Settings size={18} /> },
        { name: "Help", path: "/user/help", icon: <HelpCircle size={18} /> },
    ];


    const cartQuantity = useMemo(() => {
        return cart ? Object.keys(cart).map(element => cart[element].length).reduce((sum, i) => sum + i, 0) : 0
    }, [cart])

    useEffect(() => {
        const myclick = (event) => {
            if (event.key === "Escape") {
                setUserMenu(false)
            };
        }
        window.addEventListener("keydown", myclick)
        return () => {
            window.removeEventListener("keydown", myclick)
        }
    }, [])

    return (
        <>
            <div className="flex items-center  gap-6">
                <div className="relative hidden sm:block">
                    <NavLink
                        to={"/user/cart"}
                        className={`px-1 py-2 rounded-lg text-sm  transition hover:text-green-400 dark:text-white text-green-500`}
                    >
                        <FaCartShopping className=' text-2xl' />
                    </NavLink>
                    {cart && cartQuantity > 0 && (
                        <span className="absolute top-0 -right-2 bg-green-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full animate-bounce">
                            {cartQuantity}
                        </span>
                    )}
                </div>
                <button onClick={() => setUserMenu(true)} className={` p-2 flex rounded-full cursor-pointer dark:text-white text-green-400  ${userMenu ? "bg-green-500/10" : ""} relative`} title={"Hello, " + user?.name}>
                    <Menu />
                </button>
                <div className={`fixed top-0 -right-2.5 bottom-0 min-h-screen bg-white dark:bg-gray-950 backdrop-blur-2xl text-left pt-8 pb-2  ${userMenu ? " w-[100%] sm:w-72 md:w-96 px-2 opacity-100" : "w-0 opacity-0"} overflow-hidden transition-all duration-300 text-nowrap rounded-lg z-50 flex flex-col justify-between`}>

                    <button
                        onClick={() => setUserMenu(false)}
                        className="absolute top-4 right-5 cursor-pointer  rounded-sm dark:text-white text-gray-950 border border-green-500 px-3 py-1 shadow transition"
                    >
                        Close
                    </button>
                    <div className="flex flex-col gap-2 my-4 px-4">
                        <h2 className="uppercase text-gray-900 font-bold dark:text-white border-b border-gray-500 pb-1 mb-2">
                            <span className='block text-lg'>Fresh</span><span className='block text-sm'>Grocery</span>
                        </h2>
                        {menuLinks.map((item, index) => (
                            <NavLink
                                key={index}
                                to={item.path}
                                className={({ isActive }) =>
                                    `relative flex ${item.name === "Cart" && "flex sm:hidden"} items-center group border-2  gap-3 peer px-4 py-2 rounded-lg text-xs sm:text-sm  transition duration-100 ${isActive
                                        ? "bg-green-100 text-black dark:text-green-900 border-green-300 shadow-md "
                                        : " bg-white dark:bg-gray-950 border-gray-300  dark:border-gray-800 text-green-500 dark:hover:bg-green-400/5 hover:bg-green-200"
                                    }`
                                }
                            >
                                {item.icon}
                                <span className='text-black dark:text-white'>
                                    {item.name}
                                </span>
                                {item.name === "Cart" && cart && cartQuantity > 0 && (
                                    <span className={`bg-green-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full absolute right-3 top-[50%] -translate-y-[50%] `}>
                                        {cartQuantity}
                                    </span>
                                )}
                            </NavLink>
                        ))}
                    </div>
                    <div className="py-1 px-2">
                        <h4 className='text-xl uppercase tracking-widest text-green-400'>{user?.name}</h4>
                        <p className='text-md text-gray-600'>{user?.email}</p>
                        <button
                            onClick={logout}
                            className="flex items-center gap-2 w-full text-left px-2 py-2 text-sm border rounded-lg text-white bg-green-600 hover:bg-green-400 dark:hover:bg-green-900 mt-2 cursor-pointer transition-all duration-300"
                        >
                            <LogOut size={16} /> Logout
                        </button>
                    </div>
                </div>
            </div>
        </>

    )
}

export default UserNavbarComponents