import { createContext, useContext, useMemo } from 'react';
import { useFetchUserOrder } from '../../hooks/orders/useFetchUserOrder';
import { useUserTransaction } from '../../hooks/transaction/useUserTransaction';

const UserContext = createContext();

export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
    const { data: orders = [], isLoading: orderLoading } = useFetchUserOrder();
    const { data: transactions = [], isLoading: transactionLoading } = useUserTransaction();

    const userData = useMemo(() => ({ orders, orderLoading, transactions, transactionLoading }), [orders, transactions])

    return (
        <UserContext.Provider value={userData}>{children}</UserContext.Provider>
    )
}
