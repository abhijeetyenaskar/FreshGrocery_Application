import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const useDecreseCartItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (product) => {
      const payload = { ...product };
      delete payload.sellerId;
      const res = await axios.post(
        "/api/app/protected/cart/remove-cartItem",
        payload,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      return res.data;
    },
    onMutate: async (product) => {
      await queryClient.cancelQueries({
        queryKey: ["cart"],
        exact: true,
      });
      const prevState = queryClient.getQueryData(["cart"]);
      const { productId, sellerId, quantity } = product; 

      queryClient.setQueryData(["cart"], (old = {}) => {
        const updatedCart = structuredClone(old);
        const sellerItems = updatedCart[sellerId] || [];

        const updatedSellerItems = sellerItems.reduce((acc, item) => {
          if (item.productId === productId) {
            const newQty = item.quantity - quantity;
            if (newQty > 0) {
              acc.push({ ...item, quantity: newQty });
            }
          } else {
            acc.push(item);
          }
          return acc;
        }, []);

        if (updatedSellerItems.length > 0) {
          updatedCart[sellerId] = updatedSellerItems;
        } else {
          delete updatedCart[sellerId];
        }

        return Object.keys(updatedCart).length > 0 ? updatedCart : {};
      });

      return { prevCart: prevState };
    },
    onError: (_, __, context) => {
      if (context?.prevCart) {
        queryClient.setQueryData(["cart"], context.prevCart);
      }
    },
  });
};
