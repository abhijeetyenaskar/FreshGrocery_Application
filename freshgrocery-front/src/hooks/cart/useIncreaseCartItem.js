import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const useIncreaseCartItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (product) => {
      const payload = { ...product };
      delete payload.sellerId;
      console.log(payload)
      const res = await axios.post(
        "/api/app/protected/cart/add-cartItem",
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

      const prevCart = queryClient.getQueryData(["cart"]);

      // Always deep-clone the cache to avoid reference mutation issues
      const updatedCart = structuredClone(prevCart || {});

      const { productId, sellerId, quantity } = product;

      const sellerItems = updatedCart[sellerId] ?? [];
      const index = sellerItems.findIndex((i) => i.productId === productId);

      updatedCart[sellerId] =
        index >= 0
          ? sellerItems.map((i, idx) =>
              idx === index ? { ...i, quantity: i.quantity + quantity } : i
            )
          : [...sellerItems, { productId, sellerId, quantity }];

      queryClient.setQueryData(["cart"], updatedCart);

      return { prevCart };
    },
    onError: (_, __, context) => {
      if (context?.prevCart) {
        queryClient.setQueryData(["cart"], context.prevCart);
      }
    },
  });
};
