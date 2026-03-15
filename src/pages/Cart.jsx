import React from 'react'
import { useSelector } from 'react-redux'
import { MdDelete } from "react-icons/md";
import "./Cart.css"
import ec from "../assets/emptycart.png"
import Cartcard from '../components/Cartcard/Cartcard.jsx'

function Cart() {
      let items = useSelector((state) => state);
      let total=items.cart.reduce((a,b)=>a+b.price,0)
  return (
    <div className="Cart">
      {items.cart.length<=0?<div className='empty-cart'>
            <img src={ec} alt=""/>
            <h1>Your Cart is Empty</h1>
      </div>:
      <div className="cartCard-section">
            {items.cart.map((item)=>(
            <CartCard name={item.name} image={item.image} price={item.price} id={item.id}/>
                  ))}
      <div className="price-section">
            <span>Total Product in Cart:{items.cart.length}</span>
            <span>Total Price:{total} </span>
      </div>
      </div>
      }

    </div>
  )
}

export default Cart
