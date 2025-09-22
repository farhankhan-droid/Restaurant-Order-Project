
import { useEffect, useState } from "react";
import api from "../api";
import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Badge from "react-bootstrap/Badge";

export default function Top3Restaurants({ myfilter = {} ,onApply }) {
  const [top, setTop] = useState([]);

  useEffect(() => {
    if (!myfilter?.from || !myfilter?.to) return;

    api
      .get("/gettop3restaurants", {
        params: {
          from: myfilter.from,
          to: myfilter.to,
          restaurantname: myfilter.restaurantname || null,
        },
      })
      .then((res) => {
        const data = res.data;
        setTop(Array.isArray(data) ? data : [data]);
      })
      .catch((err) => console.error("Error fetching top restaurants:", err));
  }, [myfilter]);

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-primary">
        {myfilter.restaurantname ? ` ${myfilter.restaurantname} Trends` : "🏆 Top 3 Restaurants"}
      </h2>

      {top.length === 0 ? (
        <p className="text-muted fst-italic">Not available</p>
      ) : (
        <Row className="g-4">
          {top.map((r, index) => (
            <Col key={r.id} md={4} sm={12} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <Card.Title className="text-primary">{r.name}</Card.Title>
                    {!myfilter.restaurantname && <Badge bg="primary">#{index + 1}</Badge>}
                  </div>

               
                  {myfilter.restaurantname && r.trends ? (
                    <>
                      <h6 className="fw-bold"> Daily Trends</h6>
                      {r.trends.map((t) => (
                        <div key={t.order_date} className="mb-2">
                          <strong>{t.order_date}</strong>
                          <br />
                           Orders: {t.orders_count}
                          <br />
                           Revenue: ₹{t.revenue}
                          <br />
                           Avg Order Value: ₹{Math.round(t.aov)}
                        </div>
                      ))}

                      <h6 className="fw-bold mt-3">⏰ Peak Hours</h6>
                      {Object.entries(r.peak_hours || {}).map(([date, hour]) => (
                        <div key={date}>
                          {date}: {hour}:00
                        </div>
                      ))}
                    </>
                  ) : (
                    <>
                      <strong>Revenue:</strong> ₹{r.revenue}
                      <br />
                       <strong>Orders:</strong> {r.orders_count}
                      <br />
                       <strong>Avg Order Value:</strong> ₹{Math.round(r.aov)}
                      <br />
                      <strong>Peak Hours:</strong>{" "}
                      {Object.entries(r.peak_hours || {}).map(([date, hour]) => (
                        <div key={date}>
                          {date}: {hour}:00
                        </div>
                      ))}
                    </>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
}
