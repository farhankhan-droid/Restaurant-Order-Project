// src/components/Filters.js
import { useState } from "react";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

export default function Filters({ onApply,restaurantname }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  
  const handleApply = () => {
    onApply({ from, to,restaurantname });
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
      <Col xs="mt-auto text-center">
    
        <Button variant="primary"  className="rounded-pill px-4 mt-2" onClick={handleApply}>
         See Order Trends
        </Button>
      </Col>
    </Row>
  );
}
