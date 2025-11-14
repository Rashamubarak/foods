import React, { useEffect, useState } from 'react'
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  InputGroup
} from 'react-bootstrap'
import AppNavbar from '../Components/Navbar'
import { getRestaurants } from '../services/restaurantService'
import { Link } from 'react-router-dom'

const Home = () => {
  const [restaurants, setRestaurants] = useState([])
  const [filtered, setFiltered] = useState([])

  const [searchText, setSearchText] = useState('')
  const [ratingFilter, setRatingFilter] = useState('')
  const [locationFilter, setLocationFilter] = useState('')

  useEffect(() => {
    const load = async () => {
      const res = await getRestaurants()
      setRestaurants(res)
      setFiltered(res)
    }
    load()
  }, [])

  useEffect(() => {
    let result = restaurants

    if (searchText) {
      result = result.filter((r) =>
        r.name.toLowerCase().includes(searchText.toLowerCase())
      )
    }

    if (ratingFilter) {
      result = result.filter((r) => (r.rating || 0) >= Number(ratingFilter))
    }

    if (locationFilter) {
      result = result.filter((r) =>
        r.location?.toLowerCase().includes(locationFilter.toLowerCase())
      )
    }

    setFiltered(result)
  }, [searchText, ratingFilter, locationFilter, restaurants])

  return (
    <>
      <AppNavbar />

      <Container className="mt-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold text-warning">🍽️ Foodie-review</h2>
          <Button as={Link} to="/add-restaurant">
            Add Restaurant
          </Button>
        </div>

        {/* Search & Filters */}
        <Row className="mb-4 g-3">
          <Col md={5}>
            <InputGroup>
              <Form.Control
                placeholder=" Search restaurants..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </InputGroup>
          </Col>

          <Col md={3}>
            <Form.Select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
            >
              <option value=''>⭐ Filter by Rating</option>
              <option value="4">4⭐ & above</option>
              <option value="3">3⭐ & above</option>
              <option value="2">2⭐ & above</option>
              <option value="1">1⭐ & above</option>
            </Form.Select>
          </Col>

          <Col md={4}>
            <Form.Control
              placeholder=" Filter by Location"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
            />
          </Col>
        </Row>

        {/* Restaurant Cards */}
        {filtered.length === 0 ? (
          <p className="text-center text-muted">No matching restaurants found.</p>
        ) : (
          <Row>
            {filtered.map((res) => (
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
                      as={Link}
                      to={`/restaurant/${res.id}`}
                      variant="primary"
                      className="w-100"
                    >
                      View Details
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </>
  )
}

export default Home
