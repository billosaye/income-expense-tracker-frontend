import { Modal, Button, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { incomeSchema } from "../../forms/incomeSchema";
import { ClipLoader } from "react-spinners";

export default function AddIncomeModal({ show, onClose, onSubmitIncome, loading }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(incomeSchema),
    defaultValues: { amount: "", source: "", date: "" }
  });

  function handleClose() {
    reset();
    onClose();
  }

  async function submit(values) {
    await onSubmitIncome(values);
    reset();
  }

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add Income</Modal.Title>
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
            <Form.Label>Source</Form.Label>
            <Form.Control
              type="text"
              isInvalid={!!errors.source}
              disabled={loading}
              {...register("source")}
            />
            <Form.Control.Feedback type="invalid">
              {errors.source?.message}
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
            {loading ? "Saving..." : "Save Income"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
