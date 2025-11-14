import React, { useState } from 'react'
import { Container, Card, Form, Button } from 'react-bootstrap'
import AppNavbar from '../Components/Navbar'
import { useParams, useNavigate } from 'react-router-dom'
import { addReview } from '../services/reviewService'

const AddReview = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [rating, setRating] = useState('')
  const [comment, setComment] = useState('')

  const handleSubmit = async () => {
  if (!rating) return alert("Select rating first!");

  const res = await addReview(id, { rating, comment });

  if (res.success) {
    alert("Review added!");
    window.location.href = `/restaurant/${id}`;
  } else {
    alert(res.message);
  }
};


  return (
    <>
      <AppNavbar />
      <Container className="d-flex justify-content-center mt-5">
        <Card className="p-4 shadow-lg" style={{ width: '450px' }}>
          <h4 className="fw-bold mb-3 text-primary">⭐ Add Review</h4>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Rating</Form.Label>
              <Form.Select onChange={(e) => setRating(e.target.value)}>
                <option value=''>Select rating</option>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} ⭐
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label>Comment</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Write your review..."
                onChange={(e) => setComment(e.target.value)}
              />
            </Form.Group>
            <Button className="w-100" onClick={handleSubmit}>
              Submit Review
            </Button>
          </Form>
        </Card>
      </Container>
    </>
  )
}

export default AddReview
