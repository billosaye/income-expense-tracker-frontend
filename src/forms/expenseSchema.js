import * as yup from "yup";

export const expenseSchema = yup.object({
  amount: yup
    .number()
    .typeError("Amount must be a number")
    .positive("Amount must be greater than 0")
    .required("Amount is required"),
  category: yup.string().trim().required("Category is required"),
  date: yup.string().required("Date is required")
});
