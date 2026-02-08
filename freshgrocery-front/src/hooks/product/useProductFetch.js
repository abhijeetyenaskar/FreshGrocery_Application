import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const useProductFetch = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await axios.get("/api/public/all-products"); // public endpoint
      return res.data;
    },
    staleTime: 1000 * 60 * 6,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
  });
};
