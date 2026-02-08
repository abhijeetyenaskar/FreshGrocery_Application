import { motion } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import './App.css';
import ApplicationNavbar from './components/ApplicationNavbar';
import OfflineStatusBanner from './components/OfflineStatusBanner';
import { AuthProvider } from './context/AuthContext';
import { ApplicationProvider } from './context/application/ApplicationContext';
import useOnlineStatus from './hooks/useOnlineStatus';
import Auth from "./pages/Auth";
import ForgetPassword from './pages/ForgetPassword';
import PageNotFound from './pages/PageNotFound';
import Products from "./pages/Products";
import RoleBasedRoute from './routes/RoleBasedRoute';
const Help = lazy(() => import('./pages/user/Help'));
const Settings = lazy(() => import('./pages/user/Settings'));
const UserCart = lazy(() => import('./pages/user/UserCart'));
const UserCheckout = lazy(() => import('./pages/user/UserCheckout'));
const UserOrders = lazy(() => import('./pages/user/UserOrders'));
const UserTransactions = lazy(() => import('./pages/user/UserTransactions'))
const SalesReport = lazy(() => import('./pages/seller/SalesReport'))
const SellerAddProduct = lazy(() => import('./pages/seller/SellerAddProduct'))
const SellerTransactions = lazy(() => import('./pages/seller/SellerTransactions'))
const SellerAllOrders = lazy(() => import('./pages/seller/SellerAllOrders'))
const SellerAllProducts = lazy(() => import('./pages/seller/SellerAllProducts'))
const SellerDashboard = lazy(() => import('./pages/seller/SellerDashboard'))
const SellerLayout = lazy(() => import('./pages/seller/SellerLayout'))
const SellerSetting = lazy(() => import('./pages/seller/SellerSetting'))
const ResetPassword = lazy(() => import('./pages/ResetPassword'))
const GroceryIndex = lazy(() => import('./pages/GroceryIndex'))
const ProductsBySeller = lazy(() => import('./pages/ProductsBySeller'))
const Product = lazy(() => import('./pages/Product'))
const UserLayout = lazy(() => import('./pages/user/UserLayout'))

const App = () => {
  const isOnline = useOnlineStatus();
  if (!isOnline) {
    return <OfflineStatusBanner />
  }

  return (
    <BrowserRouter>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="min-h-screen select-none text-xs text-black"
      >
        <Toaster position="bottom-right"
          reverseOrder={false}
          gutter={12}
          toastOptions={{
            duration: 4000,
            style: {
              background: "#030712",
              color: "#fff",
              borderRadius: "12px",
              padding: "12px 16px",
            },
            success: {
              iconTheme: {
                primary: "#22c55e",
                secondary: "#ecfdf5",
              },
            },
            error: {
              iconTheme: {
                primary: "#ef4444",
                secondary: "#fef2f2",
              },
            },
          }} />
        <AuthProvider>
          <ApplicationProvider>
            <ApplicationNavbar />
            <Suspense fallback={<div className='dark:bg-gray-950 bg-white fixed top-0 right-0 bottom-0 left-0'></div>}>
              <Routes>
                <Route path="/" element={

                  <GroceryIndex />} />
                <Route path="/auth/login" element={<Auth />} />
                <Route path="/auth/forget" element={<ForgetPassword />} />
                <Route path="/auth/reset-password" element={<ResetPassword />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:sellername" element={<ProductsBySeller />} />
                <Route path="/products/:sellername/:id" element={<Product />} />
                <Route path="/user" element={
                  <RoleBasedRoute role="USER">
                    <Suspense fallback={<div className='dark:bg-gray-950 bg-white fixed top-0 right-0 bottom-0 left-0'></div>}>
                      <UserLayout />
                    </Suspense>
                  </RoleBasedRoute>
                }>
                  <Route path="cart" element={<UserCart />} />
                  <Route path="checkout" element={<UserCheckout />} />
                  <Route path="orders" element={<UserOrders />} />
                  <Route path="transactions" element={<UserTransactions />} />
                  <Route path="settings" element={<Settings />} />
                  <Route path="help" element={<Help />} />
                </Route>

                <Route path="/seller" element={
                  <RoleBasedRoute role="SELLER">
                    <Suspense fallback={<div className='dark:bg-gray-950 bg-white fixed top-0 right-0 bottom-0 left-0'></div>}>
                      <SellerLayout />
                    </Suspense>
                  </RoleBasedRoute>
                }>
                  <Route path="dashboard" element={<SellerDashboard />} />
                  <Route path="add-product" element={<SellerAddProduct />} />
                  <Route path="products" element={<SellerAllProducts />} />
                  <Route path="seller-orders" element={<SellerAllOrders />} />
                  <Route path="seller-transactions" element={<SellerTransactions />} />
                  <Route path="sales-report" element={<SalesReport />} />
                  <Route path="settings" element={<SellerSetting />} />
                </Route>
                <Route path="*" element={<PageNotFound />} />
              </Routes>
            </Suspense>

          </ApplicationProvider>
        </AuthProvider>
      </motion.div >
    </BrowserRouter>
  );

}

export default App