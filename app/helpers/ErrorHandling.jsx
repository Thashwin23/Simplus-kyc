// helpers/errorHandler.js

export const handleApiError = (
  error,
  fallbackMessage = "Something went wrong"
) => {
  const errorMessage =
    error?.response?.data?.message || error?.message || fallbackMessage;

  console.error("API Error:", errorMessage);
};
