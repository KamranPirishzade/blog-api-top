import axios from "axios";

type ApiErrorBody = {
  error?: string;
  errors?: { msg: string; fieldName?: string }[];
};

export function getErrorMessage(error: unknown, fallback = "Something went wrong") {
  if (axios.isAxiosError<ApiErrorBody>(error)) {
    if (!error.response) return "Cannot reach the server. Please try again.";

    const data = error.response.data;
    if (data?.errors?.length) return data.errors.map((e) => e.msg).join(", ");
    if (data?.error) return data.error;
  }

  if (error instanceof Error) return error.message;
  return fallback;
}
