import React, { useEffect, useState } from "react";
import { Container, Card, Button, Form, Badge } from "react-bootstrap";
import AppNavbar from "../Components/Navbar";
import { useParams, Link } from "react-router-dom";
import { getRestaurantById, deleteRestaurant } from "../services/restaurantService";
import { getReviews, deleteReview } from "../services/reviewService";
import { getDishes, deleteDish } from "../services/dishService";
import { getCurrentUser } from "../services/authService";

const RestaurantDetails = () => {
  const currentUser = getCurrentUser();
  const { id } = useParams();

  const [restaurant, setRestaurant] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [dishes, setDishes] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const load = async () => {
      const res = await getRestaurantById(id);
      setRestaurant(res);

      const rev = await getReviews(id);
      setReviews(rev.data || rev);

      const dishData = await getDishes(id);
      setDishes(dishData);
    };
    load();
  }, [id]);

  if (!restaurant) return <p className="text-center mt-4">Loading...</p>;

  // 🔍 Filter dishes by name or category
  const filteredDishes = dishes.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    (d.category && d.category.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <>
      <AppNavbar />
      <Container className="mt-4">

        <Card className="shadow-lg">
          <Card.Img
            variant="top"
            src={restaurant.imageUrl}
            height="300"
            style={{ objectFit: "cover", background: "#fff" }}
          />
          <Card.Body>
            <Card.Title className="fs-3 fw-bold d-flex justify-content-between">
              {restaurant.name}

              {/* Edit / Delete Restaurant */}
              {currentUser && (
                <div className="d-flex gap-2">
                  <Button as={Link} to={`/restaurant/${id}/edit`} variant="warning" size="sm">
                    ✏️ Edit
                  </Button>

                  <Button
                    variant="danger"
                    size="sm"
                    onClick={async () => {
                      if (window.confirm("Delete this restaurant?")) {
                        await deleteRestaurant(id);
                        window.location.href = "/";
                      }
                    }}
                  >
                    🗑 Delete
                  </Button>
                </div>
              )}
            </Card.Title>

            <Card.Subtitle className="text-muted">{restaurant.location}</Card.Subtitle>
            <p className="fs-4 text-warning">⭐ {restaurant.rating || 0}</p>

            {/* Add Review */}
            <Button as={Link} to={`/restaurant/${id}/add-review`} className="mb-3">
              ➕ Add Review
            </Button>

            <hr />

            {/* ⭐ Reviews Section */}
            <h4 className="mt-3">Reviews</h4>
            {reviews.length === 0 ? (
              <p className="text-muted">No reviews yet.</p>
            ) : (
              reviews.map((rev) => (
                <Card key={rev.id} className="p-3 shadow-sm mb-3">
                  <p className="fw-bold">⭐ {rev.rating}</p>
                  <p>{rev.comment}</p>

                  {/* Review Controls for Owner */}
                  {rev.user === currentUser?.email && (
                    <div className="d-flex gap-2 mt-2">
                      <Button
                        size="sm"
                        variant="warning"
                        as={Link}
                        to={`/restaurant/${id}/review/${rev.id}/edit`}
                      >
                        ✏️ Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={async () => {
                          if (window.confirm("Delete review?")) {
                            await deleteReview(id, rev.id);
                            window.location.reload();
                          }
                        }}
                      >
                        🗑 Delete
                      </Button>
                    </div>
                  )}
                </Card>
              ))
            )}

            <hr />

            {/* 🍽 Menu Section */}
            <h4 className="mt-3">🍽 Menu</h4>

            {/* Add Dish */}
            <Button
              as={Link}
              to={`/restaurant/${id}/add-dish`}
              className="mb-3"
              variant="success"
            >
              ➕ Add Dish
            </Button>

            {/* 🔍 Search filter */}
            <Form.Control
              placeholder="Search dishes or category..."
              className="mb-3"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {filteredDishes.length === 0 ? (
              <p className="text-muted">No dishes added yet.</p>
            ) : (
              filteredDishes.map((dish) => (
                <Card key={dish.id} className="mb-3 shadow-sm p-3">
                  <div className="d-flex justify-content-between align-items-center">
                    
                    <div>
                      <h5>
                        {dish.name}{" "}
                        {dish.category && (
                          <Badge bg="info" className="ms-2">{dish.category}</Badge>
                        )}
                      </h5>
                      <p className="text-muted">${dish.price}</p>
                    </div>

                    {/* dish actions */}
                    {currentUser && (
                      <div className="d-flex gap-2">
                        <Button
                          size="sm"
                          variant="warning"
                          as={Link}
                          to={`/restaurant/${id}/dish/${dish.id}/edit`}
                        >
                          ✏️ Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={async () => {
                            if (window.confirm("Delete dish?")) {
                              await deleteDish(id, dish.id);
                              window.location.reload();
                            }
                          }}
                        >
                          🗑 Delete
                        </Button>
                      </div>
                    )}
                  </div>
                </Card>
              ))
            )}

          </Card.Body>
        </Card>
      </Container>
    </>
  );
};

export default RestaurantDetails;
