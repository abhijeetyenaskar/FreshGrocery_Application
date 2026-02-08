import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";


const usePasswordChange = (waitHandler) => {
  return useMutation({
    mutationFn: async ({ newpassword, repassword }) => {
      const { data } = await axios.post("/api/app/protected/change-password", {
        newpassword,
        repassword,
      });
      return data;
    },
    onSuccess: (data) => {
      toast.success("Changed Successfully!!");
      waitHandler(false);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message ?? "Server Error");
      waitHandler(false);
    },
  });
};

export default usePasswordChange;
