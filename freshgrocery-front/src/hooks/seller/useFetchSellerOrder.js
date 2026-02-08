import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const useFetchSellersOrder = () => {
  return useQuery({
    queryKey: ["seller-orders"],
    queryFn: async () => {
      const res = await axios.get(`/api/app/protected/order/allorders`, {
        withCredentials: true,
      });
      return res.data;
    },
    refetchOnWindowFocus: false, 
    refetchOnMount: false, 
    refetchOnReconnect: false,
  });
};
