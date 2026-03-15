import React from 'react'
import { useDispatch } from 'react-redux'
import { RemoveItem } from '../../redux/cartSlice.js'
import { MdDelete } from "react-icons/md";
import "./Cartcard.css"

function Cartcard({ name, price, image, id }) {
      let dispatch = useDispatch()
  return (
    <div className="CartCard">
      <div className="left-card">
            <img src={image} alt=" "/>
            <div className="name-price">
                  <span>{name}</span>
                 <span>Rs. {price}/-</span>
            </div>
      </div>
      <div className="right-card">
            <button onClick={()=>{
                  dispatch(RemoveItem(id))
                  alert("An Item is Removed from the Cart")
            }}>Remove <MdDelete /></button>
      </div>

    </div>
  )
}

export default Cartcard
