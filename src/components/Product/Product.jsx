import React from 'react'
import { useDispatch } from 'react-redux'
import { Additem } from '../../redux/cartSlice'
import './Product.css'

function Product({ name, image, price, id }) {
  const dispatch = useDispatch()

  return (
    <div className="product">
      <img src={image} alt={name} />
      <div className="product-details">
        <span className="name">{name}</span>
        <span className="price">Rs {price}</span>
        <button
          onClick={() => dispatch(Additem({ name, image, price, id }))}
        >
          Add +
        </button>
      </div>
    </div>
  )
}

export default Product
