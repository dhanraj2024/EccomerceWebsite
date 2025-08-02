import React, { useContext } from 'react'
import { CartContext } from '../Context/CartContext'
import { NavLink } from 'react-router-dom'
import './Cart.css'

function Cart() {
    let {cart}=useContext(CartContext)

  return (

    <div className='cart-page' >
        <h1>Cart Page</h1>
        {
            cart.map((product)=>{
                return (
                    <>
                    <div className="product-card">
                          <img src={product.thumbnail} alt={product.title} />
                          
                          <div className="product-content">
                            <h3>{product.title}</h3>
                            <p className="product-category">📦 {product.category}</p>
                            <p>{product.description}</p>
                            <div className="price-rating">
                              <span>💲 {product.price}</span>
                              <span>⭐ {product.rating}</span>
                            </div>
                            <NavLink to={`/details/${product.id}`}>View details...</NavLink>
                          </div>
                          
                          <div className="product-footer">
                        
                            <button className="btn btn-success" >
                              🛍️Remove from Cart
                            </button>
                          </div>
                          </div>
                    </>
                )
            })
        }
    </div>
  )
  

        }
export default Cart
