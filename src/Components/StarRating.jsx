import React from 'react'

const StarRating = ({ value = 0 }) => {

  const filled = Math.round(value)
  const stars = []

  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i} style={{ color: i <= filled ? '#f8b400' : '#ddd', fontSize: 18 }}>
        ★
      </span>
    )
  }

  return <div>{stars}</div>
}

export default StarRating
