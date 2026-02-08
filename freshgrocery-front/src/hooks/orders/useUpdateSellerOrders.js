import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

export const useUpdateSellerOrders = (waitHandler) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (updateDetails) => {
      const response = await axios.post(
        `/api/app/protected/order/update-seller-orders-status`,
        updateDetails,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    },
    onMutate: async (updateDetails) => {
      await queryClient.cancelQueries({
        queryKey: ["orders"],
        exact: true,
      });
      const prevOrders = queryClient.getQueryData(["orders"]);
      const { sellerId, orderId, status } = updateDetails;
      queryClient.setQueryData(["orders"], (orders = []) => {
        if (!Array.isArray(orders)) return orders;
        return orders.map((order) => {
          if (order.orderId !== orderId) return order;

          return {
            ...order,
            sellerOrders: Array.isArray(order.sellerOrders)
              ? order.sellerOrders.map((selOrders) =>
                  selOrders.sellerId === sellerId
                    ? { ...selOrders, status }
                    : selOrders
                )
              : order.sellerOrders,
          };
        });
      });
      return { prevOrders };
    },
    onSuccess: (data) => {
      waitHandler(false);
      toast.success(data);
    },
    onError: (context) => {
      if (context?.prevOrders) {
        queryClient.setQueryData(["orders"], context.prevOrders);
      }
    },
  });
};
