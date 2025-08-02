import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
// import App from './App.jsx'
import Productlist from './Components/Productlist.jsx'
import About from './Pages/About.jsx'
import ProductDetials from './Components/ProductDetials.jsx'
import Login from './Pages/Login.jsx'
import Register from './Pages/Register.jsx'
import UserProvider from './Context/UserContext.jsx'
import Cart from './Pages/Cart.jsx'
import CartProvider from './Context/CartContext.jsx'
import ThemeProvider from './Context/ThemeContext.jsx' 
import ContactForm from './Pages/Contact.jsx'

let router=createBrowserRouter([
{
  path:'/',
  element:<App/>,
  children:[
    {
      // path:'/Products',
      index:true,//this connect navigationbar and home page same 
      element:<Productlist/>
    },
    {
      path:'/about',
      element:<About/>
    },
    {
      path:'/detials/:id',
      element:<ProductDetials/>
    },
    {
      path:'/Login',
      element: <Login/>
    },
    {
      path:'/Register',
      element: <Register/>
    },
    {
      path:'/cart',
      element:<Cart/>
    
    },
    {
      path:'/contact',
      element:<ContactForm/>
    }
  ]
}
])

createRoot(document.getElementById('root')).render(
  <ThemeProvider>
<CartProvider><UserProvider>
<RouterProvider router={router}/>
</UserProvider>
</CartProvider>
  </ThemeProvider>
  
)
