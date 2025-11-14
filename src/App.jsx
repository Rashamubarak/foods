import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import AddRestaurant from "./Pages/AddRestaurant";
import RestaurantDetails from "./Pages/RestaurantDetails";
import AddDish from "./Pages/AddDish";
import DishDetails from "./Pages/DishDetails";
import AddReview from "./Pages/AddReview";
import TopRated from "./Pages/TopRated";
import EditRestaurant from "./Pages/EditRestaurant";
import { onAuthChanged } from "./services/authService";

function ProtectedRoute({ user, children }) {
  if (user === undefined) {
    return <p style={{ textAlign: "center", padding: 50 }}>Loading...</p>;
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    const unsub = onAuthChanged((u) => setUser(u));
    return () => unsub();
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/add-restaurant" element={
          <ProtectedRoute user={user}>
            <AddRestaurant />
          </ProtectedRoute>
        } />

        <Route path="/restaurant/:id" element={<RestaurantDetails />} />

        <Route path="/restaurant/:id/add-dish" element={
          <ProtectedRoute user={user}>
            <AddDish />
          </ProtectedRoute>
        } />

        <Route path="/restaurant/:id/dish/:dishId" element={<DishDetails />} />

        <Route path="/restaurant/:id/add-review" element={
          <ProtectedRoute user={user}>
            <AddReview />
          </ProtectedRoute>
        } />

        <Route path="/top-rated" element={<TopRated />} />
        <Route path="/restaurant/:id/edit" element={<EditRestaurant />} />

        <Route
          path="/edit-restaurant/:id"
          element={
            <ProtectedRoute user={user}>
              <EditRestaurant />
            </ProtectedRoute>
          }
        />

        {/* fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
