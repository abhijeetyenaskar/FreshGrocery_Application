import { motion } from 'framer-motion';
import { Store } from 'lucide-react';
import { lazy } from 'react';
import { Link, useLocation } from "react-router-dom";
import { useAuth } from '../context/AuthContext';
const SellerNavbarComponents = lazy(() => import('./seller/SellerNavbarComponents'));
const UserNavbarComponents = lazy(() => import('./user/UserNavbarComponents'));

const ApplicationNavbar = () => {
    const location = useLocation();
    const { user, userLoading, logout, navigate } = useAuth();

    return (
        <motion.nav
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed select-none top-0 left-3 right-3 z-50 backdrop-blur-md bg-white/50 dark:bg-gray-950/50 rounded-b-lg shadow-md transition-all duration-300 border-b-2 border-l-2 border-r-2 border-t-0 border-green-100 dark:border-slate-600">
            <div className="px-4 md:px-8 py-2 flex items-center justify-between">

                {/* Logo */}
                <div
                    onClick={() => navigate("/")}
                    className="flex items-center gap-2 cursor-pointer  bg-[url('/logo-light.png')] dark:bg-[url('/logo-dark.png')] bg-contain bg-no-repeat bg-center h-10 sm:h-12 lg:h-14 w-20 sm:w-36 lg:w-40"
                >

                </div>

                {/* Desktop Menu */}
                <div className="flex text-[0.9rem] items-center gap-4 md:gap-8">
                    <Link
                        to={"/products"}
                        className="relative rounded-xl text-gray-700 dark:text-gray-300 font-medium hover:text-green-600 dark:hover:text-green-400 w-full transition group" title='Products'
                    >
                        <Store className='block md:hidden' size={20}/>
                        <span className='hidden md:block'>Products</span>
                        <span className="absolute left-0 -bottom-1 w-0 group-hover:w-full h-0.5 bg-green-600 dark:bg-green-400 transition-all duration-300"></span>
                    </Link>
                    {
                        !["/auth/forget", "/auth/login"].includes(location.pathname) &&
                        <>
                            {userLoading ? <div className='relative'>
                                <h4 className='py-0.5 px-2 backdrop-blur-xl text-green-600 dark:text-gray-200 animate-pulse bg-white/50 dark:bg-gray-950/50'>Loading</h4>
                                <span className='absolute -z-1 top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] h-8 w-8 border-b-2 animate-spin border-b-gray-700 rounded-full'></span>
                                <span className='absolute -z-1 top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] h-6 w-6 rotate-180 animate-spin  border-t-2 border-t-green-800  rounded-full'></span>
                            </div> : user !== undefined && user?.role === "USER" ?
                                <UserNavbarComponents user={user} logout={logout} />
                                : user?.role === "SELLER" ? <SellerNavbarComponents seller={user} logout={logout} /> :
                                    <button onClick={() => navigate("/auth/login")} className='relative peer py-1 px-4 rounded-sm bg-amber-500 hover:bg-amber-400 duration-300 text-sm cursor-pointer text-white active:scale-[0.98]'>
                                        Login
                                    </button>
                            }
                        </>
                    }
                </div>
            </div>
        </motion.nav>
    );
};

export default ApplicationNavbar;

