import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

const useRefundMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (transactionId) => {
      const res = await axios.post(
        `/api/app/protected/transaction/update-transactions`,
        { transactionId },
        {
          withCredentials: true,
        }
      );
      if (res.statusText !== "OK") throw new Error("Refund failed");
      return res.data;
    },
    onMutate: async (transId) => {
      await queryClient.cancelQueries({
        queryKey: ["seller-transactions"],
        exact: true,
      });

      const prevState = queryClient.getQueryData(["seller-transactions"]);
      queryClient.setQueryData(["seller-transactions"], (old = []) => {
        const sellerTransactions = structuredClone(old);

        return sellerTransactions.map((item) =>
          item.id === transId
            ? {
                ...item,
                status: "REFUNDED",
              }
            : item
        );
      });
      return { prevTransactions: prevState };
    },
    onSuccess: (data) => {
      toast.success(data);
    },
    onError: (_, __, context) => {
      if (context?.prevTransactions) {
        queryClient.setQueryData(
          ["seller-transactions"],
          context.prevTransactions
        );
      }
    },
  });
};

export default useRefundMutation;
