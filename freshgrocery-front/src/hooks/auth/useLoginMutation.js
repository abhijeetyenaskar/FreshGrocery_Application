import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const useLoginMutation = (waithandler) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: async ({ email, password }) => {
      const { data } = await axios.post("/api/auth/login", {
        email,
        password,
      });
      return data;
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["authUser"], data);
      localStorage.setItem("authentication", "true");
      navigate?.(data?.role === "SELLER" ? "/seller/dashboard" : "/");
      waithandler((prev) => ({ ...prev, auth: false }));
    },
    onError: (error) => {
      toast.error(error.response?.data ?? "Server Error");
      waithandler((prev) => ({ ...prev, auth: false }));
    },
  });
};
