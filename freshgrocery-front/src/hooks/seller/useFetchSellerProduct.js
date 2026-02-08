import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";

export const useFetchSellerProduct = () => {
  const { userLoading } = useAuth();
  return useQuery({
    queryKey: ["seller-products"],
    queryFn: async () => {
      const res = await axios.get("/api/app/protected/product/seller-products", {
        withCredentials: true,
      });
      return res.data;
    },
    enabled: userLoading === false,
    staleTime: 6 * 60 * 1000,
  });
};
