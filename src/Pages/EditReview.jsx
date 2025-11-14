import React, { useState, useEffect } from 'react'
import { Card, Container, Form, Button } from 'react-bootstrap'
import { useParams, useNavigate } from 'react-router-dom'
import AppNavbar from '../Components/Navbar'
import { getReviews, editReview } from '../services/reviewService'

const EditReview = () => {
  const { id, reviewId } = useParams()
  const navigate = useNavigate()

  const [rating, setRating] = useState("")
  const [comment, setComment] = useState("")

  useEffect(() => {
    getReviews(id).then((res) => {
      const review = res.data.find((r) => r.id === reviewId)
      setRating(review.rating)
      setComment(review.comment)
    })
  }, [id, reviewId])

  const handleUpdate = async () => {
    await editReview(id, reviewId, { rating: Number(rating), comment })
    navigate(`/restaurant/${id}`)
  }

  return (
    <>
      <AppNavbar />
      <Container className="d-flex justify-content-center mt-5">
        <Card className="p-4 shadow-lg" style={{ width: "450px" }}>
          <h4 className="fw-bold text-primary mb-3">Edit Review ✏️</h4>

          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Rating</Form.Label>
              <Form.Select value={rating} onChange={(e) => setRating(e.target.value)}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>{n} ⭐</option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Comment</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
            </Form.Group>

            <Button className="w-100" onClick={handleUpdate}>
              Update Review
            </Button>
          </Form>
        </Card>
      </Container>
    </>
  )
}

export default EditReview
