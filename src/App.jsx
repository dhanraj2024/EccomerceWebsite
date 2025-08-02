import { useContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import Products from './Components/Products'
import Productlist from './Components/Productlist'
import { NavLink, Outlet } from 'react-router-dom'
import { UserContext } from './Context/UserContext'
import { ThemeContext } from './Context/ThemeContext'
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';



// import 'bootstrap/dist/css/bootstrap.min.css';
// import NavBar from './Components/Hydro/Navbar'
// import HeroSection from './Components/Hydro/Herosection'
// import WhyHydronova from './Components/Hydro/WhyHydronova'
// import Footer from './Components/Hydro/Footer'
// import NavigationBar from './NavigationBar'

function App() {
  const [count, setCount] = useState(0)

  let {theme, settheme}=useContext(ThemeContext)
  let {users}=useContext(UserContext)

  let bg={}

  if(theme=='light')
  {
    bg={
      backgroundColor: 'white',
      color: 'black'
    }
  }
  else
  {
    bg={
        backgroundImage: 'linear-gradient( #e0f2f1, #a5f0c5)',
      color:'white'
    }
  }

  return (
    <>
      {/* <Productlist></Productlist> */}
      {/* <NavBar></NavBar>
      <HeroSection></HeroSection>
      <WhyHydronova></WhyHydronova>
      <Footer></Footer> */}
      {/* <NavigationBar/> */}
<div style={bg}>
      <nav>
          <div className="nav-links nav-left">
        <NavLink to="">HOME</NavLink>
        <NavLink to="/">PRODUCTS</NavLink>
        <NavLink to="/About">ABOUT</NavLink>
        <NavLink to="/Contact">CONTACT FORM</NavLink>
      </div>
        
        {
          users!=null?<span>{users}</span>:      <div className="nav-links nav-right">
        <NavLink to="/Login" className="btn">LOGIN</NavLink>
        <NavLink to="/Register" className="btn">SIGNUP</NavLink>
      </div>
        }
        
      {
        theme='light'?<DarkModeIcon onClick={()=>{settheme('dark')}}/>:<LightModeIcon onClick={()=>{settheme('light')}}/>
      }

</nav>
<Outlet></Outlet>
   {/* <Productlist></Productlist> */}
   </div>
    </>
  )
}

export default App
