// src/components/Top3Filter.js
import { useState } from "react";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

export default function Top3Filter({ onApply }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  
const handleApply = () => {
  if (onApply) onApply({ from, to });
};

  return (
    <Row className="g-2 align-items-end">
      <Col>
        <label className="form-label mb-1">From</label>
        <input
          type="date"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="form-control"
        />
      </Col>
      <Col>
        <label className="form-label mb-1">To</label>
        <input
          type="date"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="form-control"
        />
      </Col>
      <Col xs="auto" className="mt-2">
        <Button
          variant="primary"
          className="rounded-pill px-4"
          onClick={handleApply}
        >
           See Top3 
        </Button>
      </Col>
    </Row>
  );
}
