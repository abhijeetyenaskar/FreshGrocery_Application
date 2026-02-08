import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useMemo } from "react";

export const useAuthValidation = () => {
  return useQuery({
    queryKey: ["authUser"],
    queryFn: async () => {
      try {
        const { data } = await axios.get("/api/app/protected/validate");
        await new Promise((resolve) => setTimeout(resolve, 5000));
        return data;
      } catch (error) {
        if (error.response?.status === 401) {
          console.clear();
          return null;
        }
        throw err;
      }
    },
    enabled: useMemo(() => {
      return localStorage.getItem("authentication") === "true";
    }, []),
    retry: false,
  });
};
