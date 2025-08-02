import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { UserContext } from '../Context/UserContext'
import { CartContext } from '../Context/CartContext'


function Products(props) {
 let {user}=useContext(UserContext)
let {cart}=useContext(CartContext)

function addcart(){

  console.log(user);
  
   if (user==null) {
    alert('Please login to add products to your cart.');
      
    } else {

      cart.push(product)
      alert('Item is added');


    }
  }

    let product = props.product
    return (
        <>
            <div className="product-section">
                {/* <video autoPlay loop muted playsInline className="bg-video">
                    <source src="/videos/products-bg.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video> */}
                <div className="card">
                    <img src={product.thumbnail} alt={product.title} />
                    <div className="card-body">
                        <h2>{product.title}</h2>
                        <p>{product.description}</p>
                        <h3>${product.price}</h3>
                
                        <NavLink to={`/detials/${product.id}`} className="btn details-btn">
                            View-Product-Detials
                        </NavLink>

                        <div className="btn-group">
                            <button className="btn cart-btn" onClick={addcart}>🛒 Add to Cart</button>
                            <br />
                            <button className="btn buy-btn">💰 Buy Now</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Products
