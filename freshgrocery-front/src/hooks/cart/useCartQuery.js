import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import { useQuery } from "@tanstack/react-query";

export const useCartQuery = () => {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      const res = await axios.get(`/api/app/protected/cart/get-user-carts`);
      return res.data;
    },
    enabled: !!user && user.role === "USER", 
    refetchOnWindowFocus: false, 
    refetchOnMount: false, 
    refetchOnReconnect: false,
  });
};
