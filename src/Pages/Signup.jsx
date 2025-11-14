import React, { useState } from 'react'
import { Container, Card, Form, Button } from 'react-bootstrap'
import AppNavbar from '../Components/Navbar'
import { registerUser } from '../services/authService'
import { useNavigate, Link } from 'react-router-dom'

const Signup = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSignup = async () => {
    const res = await registerUser(email, password)
    if (res.success) {
      navigate('/login')
    } else {
      alert(res.message)
    }
  }

  return (
    <>
      <AppNavbar />
      <Container className="d-flex justify-content-center mt-5">
        <Card className="p-4 shadow-lg" style={{ width: '420px' }}>
          <h3 className="fw-bold text-center mb-3 text-primary">
            Create Account ✨
          </h3>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                onChange={(e) => setPassword(e.target.value)}
              />
            </Form.Group>
            <Button className="w-100" onClick={handleSignup}>
              Signup
            </Button>
          </Form>
          <p className="text-center mt-3">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </Card>
      </Container>
    </>
  )
}

export default Signup
