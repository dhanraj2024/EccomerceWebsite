import React, { useEffect, useState } from 'react'
import Products from './Products'
import './Product.css' 
import Loading from './loading'



function Productlist() {
  const [products, setProducts] = useState([])
  const [isLoading, setLoading] = useState(true)
    let [url, seturl]=useState('https://dummyjson.com/products')
  useEffect(() => {
    fetch(url).then((resp) => resp.json())
      .then((result) => {
        setProducts(result.products)
        setLoading(false)
      })
      .catch((error) => console.log(error))
  }, [url])

  return (
    <>
      <h1 className="products-title">PRODUCTS</h1>
 <div className="category-buttons">
  <button onClick={() => seturl('https://dummyjson.com/products')}>ALL</button>
  <button onClick={() => seturl('https://dummyjson.com/products/category/beauty')}>BEAUTY</button>
  <button onClick={() => seturl('https://dummyjson.com/products/category/furniture')}>FURNITURE</button>
  <button onClick={() => seturl('https://dummyjson.com/products/category/groceries')}>GROCERIES</button>
</div>
      {isLoading ?  (
       <Loading/>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <Products key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  )
}

export default Productlist
