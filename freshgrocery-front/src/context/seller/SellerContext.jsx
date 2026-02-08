import { createContext, useContext, useState } from 'react';
import { useFetchSellersOrder } from '../../hooks/seller/useFetchSellerOrder';
import { useFetchSellerProduct } from '../../hooks/seller/useFetchSellerProduct';
import useProductDelete from '../../hooks/seller/useProductDelete';
import { useProductUpdate } from '../../hooks/seller/useProductUpdate';
import useSellerTransactions from '../../hooks/seller/useSellerTransactions';

const SellerContext = createContext();

export const useSeller = () => useContext(SellerContext);

export const SellerProvider = ({ children }) => {
    const { data: sellerProducts, isLoading: sellerProductLoading, error: sellerProductError } = useFetchSellerProduct();

    const { data: sellerOrders, isLoading: orderLoading, error: orderError } = useFetchSellersOrder();
    const { data: transactions, isLoading: loadingTransactions, isError: transactionsError } = useSellerTransactions();


    const [wait, setWait] = useState(false);
    const updateMutation = useProductUpdate(setWait);
    const deleteMutation = useProductDelete();

    const sellerData = {
        updateProduct: updateMutation.mutate, deleteProduct: deleteMutation.mutate, wait, setWait, transactions, loadingTransactions, transactionsError,
        sellerProductError, sellerProducts, sellerProductLoading, sellerOrders, orderLoading, orderError
    };

    return (
        <SellerContext.Provider value={sellerData}>{children}</SellerContext.Provider>
    )
}
