import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import toast from "react-hot-toast";

const useProductDelete = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (productId) => {
      const res = await axios.delete("/api/app/protected/product/delete-product", {
        params: { productId },
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      });
      return res.data;
    },
    onMutate: async (productId) => {
      await queryClient.cancelQueries({
        queryKey: ["seller-products"],
        exact: true,
      });
      const prevSellerProducts = queryClient.getQueryData(["seller-products"]);
      let cachedProducts = structuredClone(prevSellerProducts || []);
      cachedProducts = cachedProducts.filter(
        (item) => item.productId !== productId
      );
      queryClient.setQueryData(["seller-products"], cachedProducts);

      return { prevSellerProducts };
    },
    onSuccess: (data) => {
      toast.success(data);
    },
    onError: (error, __, context) => {
      if (context?.prevSellerProducts) {
        queryClient.setQueryData(
          ["seller-products"],
          context.prevSellerProducts
        );
      }
      toast.error(error?.response.data);
    },
  });
};

export default useProductDelete;
