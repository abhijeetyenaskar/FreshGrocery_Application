import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

export const useUpdateUserOrders = (waitHandler) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (updateDetails) => {
      const response = await axios.post(
        `/api/app/protected/order/update-user-orders-status`,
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
        queryKey: ["seller-orders"],
        exact: true,
      });
      const prevState = queryClient.getQueryData(["seller-orders"]);
      const { orderId, status } = updateDetails;

      queryClient.setQueryData(["seller-orders"], (prevSellerOrders = []) => {
        if (!prevSellerOrders) return prevSellerOrders;

        const prevOrders = structuredClone(prevSellerOrders);

        return prevOrders.map((order) =>
          order.orderId === orderId
            ? {
                ...order,
                sellerOrders: { ...order.sellerOrders, status: status },
              }
            : order
        );
      });
      return { prevState };
    },
    onSuccess: (data) => {
      waitHandler(false);
      toast.success(data);
    },
    onError: () => {
      toast.error("Sorry! Cancellation failed. Please,Try again later!");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["seller-orders"] });
    },
  });
};
