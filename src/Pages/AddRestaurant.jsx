import React, { useState } from 'react'
import { Container, Card, Form, Button } from 'react-bootstrap'
import AppNavbar from '../Components/Navbar'
import { addRestaurant } from '../services/restaurantService'
import { useNavigate } from 'react-router-dom'

const AddRestaurant = () => {
  const [name, setName] = useState('')
  const [location, setLocation] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async () => {
    if (!name || !location) {
      alert('All fields required')
      return
    }
    const res = await addRestaurant({ name, location })
    if (res.success) {
      alert('Restaurant added!')
      navigate('/')
    } else {
      alert(res.message)
    }
  }

  return (
    <>
      <AppNavbar />
      <Container className="d-flex justify-content-center mt-5">
        <Card className="p-4 shadow-lg" style={{ width: '450px' }}>
          <h3 className="fw-bold text-center mb-3">Add Restaurant</h3>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Restaurant Name</Form.Label>
              <Form.Control onChange={(e) => setName(e.target.value)} />
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label>Location</Form.Label>
              <Form.Control onChange={(e) => setLocation(e.target.value)} />
            </Form.Group>
            <Button className="w-100" onClick={handleSubmit}>
              Save
            </Button>
          </Form>
        </Card>
      </Container>
    </>
  )
}

export default AddRestaurant
