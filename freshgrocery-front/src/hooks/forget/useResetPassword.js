import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const useResetPassword = (waitHandler) => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: async (reset ) => {
      const { data } = await axios.post("/api/auth/reset-password", reset);
      return data;
    },
    onSuccess: (data) => {
      toast.success("Password successfully changed!!");
      waitHandler(false);
      navigate("/auth/login");
    },
    onError: (error) => {
      toast.error(error.response?.data?.message ?? "Server Error");
      waitHandler(false);
    },
  });
};

export default useResetPassword;
