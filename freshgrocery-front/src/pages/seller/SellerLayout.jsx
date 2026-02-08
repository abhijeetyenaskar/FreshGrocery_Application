import { Outlet } from "react-router-dom";
import { SellerProvider } from '../../context/seller/SellerContext';

export default function SellerLayout() {
  return (
    <SellerProvider>
      <main className='fixed pt-20 md:pt-24 top-0 right-0 bottom-0 left-0 overflow-y-auto bg-gray-50 dark:bg-gray-950 px-8 py-4'>
        <Outlet />
      </main>
    </SellerProvider>
  );
}
