import React from 'react'

const Car = ({make, model, year, price}) => {
  return (
    <li>
        <p>Make: {make}</p>
        <p>Model: {model}</p>
        <p>Price: {price}</p>
        <p>Year: {year}</p>
    </li>
  )
}

export default Car