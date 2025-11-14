import React, { useEffect, useState } from 'react'
import { Container, Row, Col, Card, Button } from 'react-bootstrap'
import AppNavbar from '../Components/Navbar'
import { getRestaurants } from '../services/restaurantService'
import { Link } from 'react-router-dom'

const TopRated = () => {
  const [restaurants, setRestaurants] = useState([])

  useEffect(() => {
    const load = async () => {
      const res = await getRestaurants()
      const sorted = [...res].sort((a, b) => (b.rating || 0) - (a.rating || 0))
      setRestaurants(sorted)
    }
    load()
  }, [])

  return (
    <>
      <AppNavbar />
      <Container className="mt-4">
        <h2 className="fw-bold text-primary mb-4">
          🏆 Top Rated Restaurants
        </h2>
        <Row>
          {restaurants.map((res) => (
            <Col md={4} key={res.id} className="mb-4">
              <Card className="shadow-sm">
                <Card.Img
                  variant="top"
                  src={res.imageUrl}
                  height="200"
                  style={{ objectFit: 'cover' }}
                />
                <Card.Body>
                  <Card.Title>{res.name}</Card.Title>
                  <Card.Text className="text-muted">
                    {res.location}
                  </Card.Text>
                  <p className="text-warning fw-bold">
                    ⭐ {(res.rating || 0).toFixed(1)}
                  </p>
                  <Button
                    variant="secondary"
                    as={Link}
                    to={`/restaurant/${res.id}`}
                    className="w-100"
                  >
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  )
}

export default TopRated
