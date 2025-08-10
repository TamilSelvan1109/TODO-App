import React from 'react'
import { useState } from 'react'
import Productitems from './Productitems'

const Shop = () => {

let [product,setProduct]=useState([
  {name:"Nokia", price:12001, description:"This is new Phone1"},
  {name:"Redmi", price:12002, description:"This is new Phone2"},
  {name:"Realme", price:12003, description:"This is new Phone3"},
  {name:"Samsung", price:12004, description:"This is new Phone4"}])

  return (
    <div>
      <h2>Welcome to my shop🙏</h2>
      <Productitems products={product} />
    </div>
  )
}

export default Shop
