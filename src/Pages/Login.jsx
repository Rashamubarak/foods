import React, { useState } from 'react'
import { Container, Card, Form, Button } from 'react-bootstrap'
import AppNavbar from '../Components/Navbar'
import { loginUser } from '../services/authService'
import { useNavigate, Link } from 'react-router-dom'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = async () => {
    const res = await loginUser(email, password)
    if (res.success) {
      navigate('/')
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
            Welcome Back 👋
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
            <Button className="w-100" onClick={handleLogin}>
              Login
            </Button>
          </Form>
          <p className="text-center mt-3">
            New user? <Link to="/signup">Create Account</Link>
          </p>
        </Card>
      </Container>
    </>
  )
}

export default Login
