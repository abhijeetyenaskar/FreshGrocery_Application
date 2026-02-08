import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

export const useLogoutMutation = (waithandler) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      await axios.get(`/api/app/protected/logout`);
    },
    onSuccess: () => {
      queryClient.removeQueries(["authUser"]);
      queryClient.removeQueries(["cart"]);
      queryClient.removeQueries(["orders"]);
      queryClient.removeQueries(["user-transactions"]);
      queryClient.removeQueries(["reviews"]);
      queryClient.removeQueries(["seller-transactions"]);
      queryClient.removeQueries(["seller-orders"]);
      queryClient.removeQueries(["seller-products"]);
      queryClient.removeQueries(["seller-report"]);
      localStorage.removeItem("authentication");
      toast.success("Successfully Logout!");
      waithandler((prev) => ({ ...prev, logout: false }));
    },
    onError: () => {
      toast.error("Logout Failed!");
      waithandler((prev) => ({ ...prev, logout: false }));
    },
  });
};
