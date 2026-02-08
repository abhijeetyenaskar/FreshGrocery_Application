import { useMutation } from "@tanstack/react-query";
import axios from "axios";

const useForgetPassword = (waitHandler, successHandler) => {
  return useMutation({
    mutationFn: async (email) => {
      const { data } = await axios.post("/api/auth/forgot-password", {
        email,
      });
      return data;
    },
    onSuccess: (data) => {
      successHandler(true);
      waitHandler(false);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message ?? "Server Error");
      waitHandler(false);
    },
  });
};

export default useForgetPassword;
