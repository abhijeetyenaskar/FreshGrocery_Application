import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const useSellerTransactions = () => {
  return useQuery({
    queryKey: ["seller-transactions"],
    queryFn: async () => {
      const res = await axios.get(
        "/api/app/protected/transaction/seller-transactions",
        {
          withCredentials: true,
        }
      );
      if (res.statusText !== "OK")
        throw new Error("Failed to load transactions");
      return res.data;
    },
  });
};

export default useSellerTransactions;
