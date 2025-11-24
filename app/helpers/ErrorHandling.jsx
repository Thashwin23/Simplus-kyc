// helpers/errorHandler.js
import { toast } from "react-hot-toast";

export const handleApiError = (
  error,
  fallbackMessage = "Something went wrong"
) => {
  const errorMessage =
    error?.response?.data?.message || error?.message || fallbackMessage;

  toast.error(errorMessage);
};
