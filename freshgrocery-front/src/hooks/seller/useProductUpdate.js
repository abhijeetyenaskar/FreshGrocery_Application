import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

export const useProductUpdate = (waitHandler) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (productUpdate) => {
      const payload = { ...productUpdate };
      const res = await axios.post(
        "/api/app/protected/product/update-product",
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
    onMutate: async (productUpdate) => {
      await queryClient.cancelQueries({
        queryKey: ["seller-products"],
        exact: true,
      });

      const prevSellerProducts = queryClient.getQueryData(["seller-products"]);

      let cachedProducts = structuredClone(prevSellerProducts || []);

      const { productId, price, offerPrice, stockCount } = productUpdate;

      cachedProducts = cachedProducts.map((product) =>
        product.productId === productId
          ? { ...product, price, offerPrice, stockCount }
          : product
      );

      queryClient.setQueryData(["seller-products"], cachedProducts);

      return { prevSellerProducts };
    },
    onSuccess: (data) => {
      toast.success(data);
      waitHandler(false);
    },
    onError: (error, __, context) => {
      if (context?.prevSellerProducts) {
        queryClient.setQueryData(
          ["seller-products"],
          context.prevSellerProducts
        );
      }
      waitHandler(false);
      toast.error(error?.response.data);
    },
  });
};
