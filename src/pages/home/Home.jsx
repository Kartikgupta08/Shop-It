import React, { useState } from 'react'
import bg from "../../assets/bg0.gif"
import "./Home.css"
import { dummydata } from '../../dummydata.js'
import { category } from '../../category.js'
import Product from '../../components/Product/Product.jsx'

function Home() {
  const [cate, setCate] = useState(dummydata)

  function filterProducts(selected) {
    if (selected === 'All') {
      setCate(dummydata)
      return
    }
    const updatedata = dummydata.filter((item) => item.category === selected)
    setCate(updatedata)
  }

  return (
    <div className='home'>
      <div className="hero-bg">
        <img src={bg} alt="hero-bg" />
      </div>
      <div className="category-section">
        {category.slice(0, 5).map((item) => (
          <div
            className="category-card"
            key={item.id}
            onClick={() => filterProducts(item.name)}
          >
            <img src={item.image} alt={item.name} />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
      <h1>Trending Products </h1>
      <div className="product-section">
        {cate.slice(0, 7).map((item) => (
          <Product
            key={item.id}
            name={item.name}
            price={item.price}
            image={item.image}
            id={item.id}
          />
        ))}
      </div>
    </div>
  )
}

export default Home
