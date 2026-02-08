import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

export const useSignupMutation = (waithandler) => {
  return useMutation({
    mutationFn: async ({ name, email, password }) => {
      await axios.post(
        "/api/auth/user-signup",
        { name, email, password },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
    },
    onSuccess: (data) => {
      toast.success("Signed Up Successfully!");
      waithandler((prev) => ({ ...prev, auth: false }));
    },
    onError: (error) => {
      toast.error("SignUp Failed!!");
      waithandler((prev) => ({ ...prev, auth: false }));
    },
  });
};
