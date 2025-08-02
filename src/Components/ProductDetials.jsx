import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom';
import { useState } from 'react';
import './ProductDetials.css'

function ProductDetials() {

    let[product, setproduct]=useState({});
    let {id}=useParams()

    useEffect(()=>{

        fetch(`https://dummyjson.com/products/${id}`).then((res)=>{
            res.json().then((result)=>{
                console.log(result);
                setproduct(result)
            })
        })
    },[id])

  return  (
   <div className="product-container">
  <div className="product-card">
    <img className="product-image" src={product.thumbnail} alt={product.title} />
    <h2 className="product-title">{product.title}</h2>
    <p className="product-price">Price: ₹{product.price}</p>
    <p className="product-category">Category: {product.category}</p>
    <p className="product-warranty">Warranty: {product.warrantyInformation || 'N/A'}</p>
    <p className="product-rating">Rating: ⭐ {product.rating}</p>
    <p className="product-return">Return Policy: {product.returnPolicy || 'Available'}</p>
  </div>
</div>


  )
}

export default ProductDetials
