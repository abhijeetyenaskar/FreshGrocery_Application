import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const useFetchUserOrder = () => {
  return useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      const res = await axios.get(`/api/app/protected/order/all-user-orders`, {
        withCredentials: true,
      });
      console.log(res.data)
      return res.data;
    },
    refetchOnWindowFocus: false,
    refetchOnMount: false, 
    refetchOnReconnect: false,
  });
};
