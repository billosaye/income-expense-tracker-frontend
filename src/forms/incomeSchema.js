import * as yup from "yup";

export const incomeSchema = yup.object({
  amount: yup
    .number()
    .typeError("Amount must be a number")
    .positive("Amount must be greater than 0")
    .required("Amount is required"),
  source: yup.string().trim().required("Source is required"),
  date: yup.string().required("Date is required")
});
