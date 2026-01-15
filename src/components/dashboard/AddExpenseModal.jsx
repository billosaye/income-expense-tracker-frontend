import { Modal, Button, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { expenseSchema } from "../../forms/expenseSchema";
import { ClipLoader } from "react-spinners";

export default function AddExpenseModal({ show, onClose, onSubmitExpense, loading }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(expenseSchema),
    defaultValues: { amount: "", category: "", date: "" }
  });

  function handleClose() {
    reset();
    onClose();
  }

  async function submit(values) {
    await onSubmitExpense(values);
    reset();
  }

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add Expense</Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit(submit)}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Amount</Form.Label>
            <Form.Control
              type="number"
              step="0.01"
              isInvalid={!!errors.amount}
              disabled={loading}
              {...register("amount")}
            />
            <Form.Control.Feedback type="invalid">
              {errors.amount?.message}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Control
              type="text"
              isInvalid={!!errors.category}
              disabled={loading}
              {...register("category")}
            />
            <Form.Control.Feedback type="invalid">
              {errors.category?.message}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group>
            <Form.Label>Date</Form.Label>
            <Form.Control
              type="date"
              isInvalid={!!errors.date}
              disabled={loading}
              {...register("date")}
            />
            <Form.Control.Feedback type="invalid">
              {errors.date?.message}
            </Form.Control.Feedback>
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="light" onClick={handleClose} disabled={loading}>
            Cancel
          </Button>
          <Button type="submit" disabled={loading} className="d-flex align-items-center gap-2">
            {loading && <ClipLoader size={18} />}
            {loading ? "Saving..." : "Save Expense"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
