import { createContext, useCallback, useContext, useMemo, useRef } from 'react';
import { useCartQuery } from '../../hooks/cart/useCartQuery';
import { useDecreseCartItem } from '../../hooks/cart/useDecreseCartItem';
import { useIncreaseCartItem } from '../../hooks/cart/useIncreaseCartItem';
import { useProductFetch } from '../../hooks/product/useProductFetch';
import { useApplicationSse } from '../../hooks/sse/useApplicationSse';
import { useAuth } from '../AuthContext';

const ApplicationContext = createContext();

export const ApplicationProvider = ({ children }) => {

    const { user, navigate } = useAuth();
    const { data: userproducts, isLoading: productLoading, isError: productError } = useProductFetch();

    useApplicationSse(user?.role);

    const quantityIncreaseRef = useRef(0)
    const debounceIncrementTimerRef = useRef(null);
    const quantityDecreaseRef = useRef(0)
    const debounceDecrementTimerRef = useRef(null);

    const { data: cart, isLoading: cartLoading } = useCartQuery();

    const addToCart = useIncreaseCartItem();
    const removeToCart = useDecreseCartItem();

    const capitalizedText = useCallback((text = "") => {
        return text.split(" ").map(item => item.charAt(0).toUpperCase() + item.slice(1)).join(" ");
    }, [])

    /* cart operations */
    const addToCartHandler = useCallback(async (productId, sellerId) => {
        if (!user || user?.role !== "USER") {
            navigate("/auth/login");
            return;
        }
        quantityIncreaseRef.current += 1;
        if (!debounceIncrementTimerRef.current) {
            debounceIncrementTimerRef.current = setTimeout(() => {
                addToCart.mutate({ productId, sellerId, quantity: quantityIncreaseRef.current });
                quantityIncreaseRef.current = 0;
                debounceIncrementTimerRef.current = null;
            }, 300);
        }

    }, [user?.role])

    const removeToCartHandler = useCallback(async (productId, sellerId) => {
        if (!user || user?.role !== "USER") {
            navigate("/auth/login");
            return;
        }
        quantityDecreaseRef.current += 1;
        if (!debounceDecrementTimerRef.current) {
            debounceDecrementTimerRef.current = setTimeout(() => {
                removeToCart.mutate({ productId, sellerId, quantity: quantityDecreaseRef.current });
                quantityDecreaseRef.current = 0;
                debounceDecrementTimerRef.current = null;
            }, 300);
        }
    }, [user?.role])


    const cartData = useMemo(() => {
        try {
            if (!cartLoading && !productLoading && user?.role === "USER") {
                const cartSeller = Object.keys(cart);
                if (cartSeller?.length > 0) {
                    const products = userproducts.flatMap(item => item.products);
                    const cartSessionBySeller = cartSeller.map(seller => {
                        const sellerProducts = cart[seller].map(c => {
                            const original = products.find(p => p.productId === c.productId)
                            const cartItem = {
                                ...original,
                                quantity: c.quantity,
                                cartItemTotal: original.offerPrice * c.quantity,
                                cartItemTaxAmount: (original.offerPrice * c.quantity) * original.tax / 100
                            }
                            return cartItem;
                        })
                        const sellerTotal = sellerProducts.reduce((total, cartItem) => {
                            return { ...total, subTotal: total.subTotal + cartItem.cartItemTotal, totalTaxAmount: total.totalTaxAmount + cartItem.cartItemTaxAmount };
                        }, { subTotal: 0, totalTaxAmount: 0 })
                        return { seller, sellerProducts, sellerTotal };
                    })
                    const totalCartAmount = cartSessionBySeller.map(item => item.sellerTotal).reduce((sum, data) => {
                        return { ...sum, totalTax: sum.totalTax + data.totalTaxAmount, totalAmount: sum.totalAmount + data.subTotal, total: sum.total + (data.totalTaxAmount + data.subTotal) };
                    }, { totalTax: 0, totalAmount: 0, total: 0 });
                    return { cartSessionBySeller, totalCartAmount };
                }
            }
        } catch (error) {
            return {};
        }
    }, [cart, userproducts, user?.role])


    const appData = { removeToCartHandler, addToCartHandler, productLoading, productError, userproducts, cartLoading, cart, cartData, capitalizedText, navigate }
    return (
        <ApplicationContext.Provider value={appData}>{children}</ApplicationContext.Provider>
    )
}

export const useApplication = () => useContext(ApplicationContext)
