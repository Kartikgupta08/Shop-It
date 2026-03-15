import React from 'react'
import { SiShopee } from "react-icons/si";
import { LuSearch } from "react-icons/lu";
import { IoCartOutline } from "react-icons/io5";
import "./Nav.css";
import {useDispatch, useSelector} from"react-redux";
import { Link } from 'react-router-dom';
function Nav() {
  let dispatch=useDispatch();
  let items=useSelector((state)=>state);
  return (
    <div>
      <div className="top-nav">
        <div className="logo">
          <Link to="/" className="brand">
            <span>Shop-It</span>
            <SiShopee />
          </Link>
          <form className='search-box'>
            <input type="text" placeholder="Search products..." />
            <button><LuSearch /></button>
          </form>
          <Link to="/cart" className="cart-box">
            <IoCartOutline />
            <span>{items.cart.length}</span>
          </Link>
        </div>
      </div>
      <div className="bottom-nav">
        <Link to="/"><li>Home</li></Link>
        <Link to="/Shop"><li>Shop</li></Link>
        <Link to="/Cart"><li>Cart</li></Link>
        <Link to="/Contact"><li>Contact</li></Link>
      </div>
    </div>
  )
}

export default Nav
