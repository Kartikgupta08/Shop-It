import React, { useState } from 'react'
import"./Shop.css"
import { SiShopee } from "react-icons/si";
import {category} from"../../category"
import {dummydata} from"../../dummydata"
import Product from '../../components/Product/Product'
function Shop() {
       let [cate, setCate] = useState(dummydata)
        function filterProducts(category) {
            if(category==="All")
            {
                  setCate(dummydata)
            }else{
                const updatedata = dummydata.filter((item) => (item.category === category))
          setCate(updatedata)  
            }
        }
  return (
    <div className="Shop">
      <div className="heading">
            <span>Shop</span>
             <SiShopee/>
      </div>
       <div className="category-section">
        {category.map((item) => (
          <div className="category-card" onClick={()=>{
            filterProducts(item.name)
          }}>
            <img src={item.image} alt="" />
            <span>{item.name}</span>
          </div>
        ))
        }
      </div>
       <div className="product-section">
        {cate.slice(0, 7).map((item) => (
          <Product name={item.name} price={item.price} image={item.image} id={item.id} />
        ))}
      </div>
    </div>
  )
}

export default Shop
