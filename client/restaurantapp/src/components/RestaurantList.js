
import { useEffect, useState } from "react";
import api from "../api";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Filters from "./Filters";
import Top3Filter from "./Top3filter";
import TopRestaurants from "./TopRestaurants";
import Top3Restaurants from "./Top3restaurants";

const restaurantImages = {
  "Tandoori Treats": "/images/restaurants/Tandoori Treats.jpg",
  "Burger Hub": "/images/restaurants/Burger Hub.jpg",
  "Pasta Palace": "/images/restaurants/Pasta Palace.jpg",
  "Sushi Bay": "/images/restaurants/Sushi Bay.jpg",
};

export default function RestaurantList({ filters, onApply, onAmount, onTop3, view }) {
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");
  const [amountRestaurants, setAmountRestaurants] = useState([]);
  const [hourFrom, setHourFrom] = useState("");
  const [hourTo, setHourTo] = useState("");
  const [hourRestaurants, setHourRestaurants] = useState([]);
  const [viewHour, setViewHour] = useState(false);
  const [top3Filters, setTop3Filters] = useState(null);


  useEffect(() => {
    api
      .get("/getrestaurants", { params: { q: search, sort, ...filters } })
      .then((res) => setRestaurants(res.data))
      .catch((err) => console.error(err));
  }, [search, sort, filters]);


  const applyHourFilter = () => {
    if (!hourFrom || !hourTo) return;
    api
      .get("/getrestaurantsbyhour", { params: { fromHour: hourFrom, toHour: hourTo } })
      .then((res) => {
        setHourRestaurants(res.data);
        setViewHour(true); // show only hour filter results
      })
      .catch((err) => console.error(err));
  };


  const applyAmountFilter = () => {
    if (!minAmount || !maxAmount) return;
    onAmount({ min: minAmount, max: maxAmount });
    api
      .get("/getamountrange", { params: { minamount: minAmount, maxamount: maxAmount } })
      .then((res) => setAmountRestaurants(Array.isArray(res.data) ? res.data : [res.data]))
      .catch((err) => console.error(err));
  };

  const renderCards = (data) => (
    <Row className="g-4">
      {data.map((r) => (
        <Col key={r.id} lg={4} md={6} sm={12}>
          <Card className="h-100 shadow-sm border-0 rounded-4 hover-shadow transition">
            <Card.Img
              variant="top"
              src={
                restaurantImages[r.name] ||
                `https://via.placeholder.com/400x220.png?text=${encodeURIComponent(r.name)}`
              }
              alt={r.name}
              className="rounded-top"
              style={{ height: "200px", objectFit: "cover" }}
            />
            <Card.Body className="d-flex flex-column">
              <Card.Title className="text-primary fw-bold fs-5">{r.name}</Card.Title>
              {r.revenue && (
                <Card.Text>
                   Revenue: {r.revenue} <br />
                   Orders: {r.orders_count} <br />
                   Avg Order: {Math.round(r.aov)}
                </Card.Text>
              )}
              <div className="my-3">
                <Filters onApply={onApply} restaurantname={r.name} />
              </div>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-primary text-center">🍽️ Restaurants</h2>

  
      <Row className="mb-4 g-3 align-items-end">
        <Col md={4}>
          <input
            type="text"
            placeholder="🔍 Search restaurants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-control"
          />
        </Col>
       <Col md={3}>
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="form-select"
      >
        <option value="">Sort Order</option>
        <option value="asc">⬆ Ascending</option>
        <option value="desc">⬇ Descending</option>
      </select>
    </Col>

        <Col md={5}>
          <Top3Filter
            onApply={(f) => {
              setTop3Filters(f);
              setViewHour(false);
              onTop3 && onTop3(f);
            }}
          />
        </Col>
      </Row>

     
      <Row className="mb-4 g-2 align-items-end">
        <Col md={3}>
          <label className="form-label mb-1">Min Amount</label>
          <input
            type="number"
            value={minAmount}
            onChange={(e) => setMinAmount(e.target.value)}
            className="form-control"
          />
        </Col>
        <Col md={3}>
          <label className="form-label mb-1">Max Amount</label>
          <input
            type="number"
            value={maxAmount}
            onChange={(e) => setMaxAmount(e.target.value)}
            className="form-control"
          />
        </Col>
        <Col md={3}>
          <Button
            variant="primary"
            className="rounded-pill px-4 mt-2"
            onClick={applyAmountFilter}
          >
            Check
          </Button>
        </Col>
      </Row>

   
      <Row className="mb-4 g-2 align-items-end">
        <Col md={3}>
          <label className="form-label">From Hour</label>
          <input
            type="number"
            min="0"
            max="23"
            value={hourFrom}
            onChange={(e) => setHourFrom(e.target.value)}
            className="form-control"
            placeholder="0 - 23"
          />
        </Col>
        <Col md={3}>
          <label className="form-label">To Hour</label>
          <input
            type="number"
            min="0"
            max="23"
            value={hourTo}
            onChange={(e) => setHourTo(e.target.value)}
            className="form-control"
            placeholder="0 - 23"
          />
        </Col>
        <Col md={3}>
          <Button
            variant="primary"
            className="rounded-pill px-4 mt-3"
            onClick={applyHourFilter}
          >
            Apply
          </Button>
        </Col>
      </Row>

      {viewHour
        ? hourRestaurants.length > 0
          ? renderCards(hourRestaurants)
          : <p className="text-muted fst-italic text-center">No restaurants found in this hour range</p>
        : view === "amount"
          ? amountRestaurants.length > 0
            ? renderCards(amountRestaurants)
            : <p className="text-muted fst-italic text-center">No results for given amount range</p>
          : view === "top3"
            ? top3Filters
              ? <Top3Restaurants myfilter={top3Filters} />
              : <p className="text-muted fst-italic text-center">Apply Top 3 filter to see results</p>
            : view === "top"
              ? <TopRestaurants filters={filters} />
              : view === "list"
                ? restaurants.length > 0
                  ? renderCards(restaurants)
                  : <p className="text-muted fst-italic text-center">No restaurants found</p>
                : null
      }
    </div>
  );
}
