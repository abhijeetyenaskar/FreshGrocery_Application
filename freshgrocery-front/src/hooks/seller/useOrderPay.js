import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

const useOrderPay = (waitHandler) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payment) => {
      const payload = { ...payment };
      const res = await axios.post("/api/app/protected/order/payment", payload, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      });
      return res.data;
    },
    onMutate: async (payment) => {
      await queryClient.cancelQueries({
        queryKey: ["seller-orders"],
        exact: true,
      });

      const prevState = queryClient.getQueryData(["seller-orders"]);
      const { orderId } = payment; // quantity to reduce by

      queryClient.setQueryData(["seller-orders"], (old = []) => {
        const sellerOrders = structuredClone(old);

        return sellerOrders.map((item) =>
          item.orderId === orderId
            ? {
                ...item,
                sellerOrders: {
                  ...item.sellerOrders,
                  paymentStatus: "PAID",
                  status: "DELIVERED",
                },
              }
            : item
        );
      });
      return { prevState };
    },
    onSuccess: (data) => {
      toast.success(data);
      waitHandler(false);
    },
    onError: (_, __, context) => {
      if (context?.prevState) {
        queryClient.setQueryData(["seller-orders"], context.prevState);
      }
      waitHandler(false);
    },
  });
};

export default useOrderPay;
