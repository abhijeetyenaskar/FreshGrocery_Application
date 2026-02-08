import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";

export const useUserTransaction = () => {
  const { userLoading } = useAuth();
  return useQuery({
    queryKey: ["user-transactions"],
    queryFn: async () => {
      const { data } = await axios.get(
        "/api/app/protected/transaction/user-transactions",
        { withCredentials: true }
      );
      return data;
    },
    enabled: userLoading === false,
    staleTime: 1000 * 60 * 5,
  });
};
