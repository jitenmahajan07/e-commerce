import React from 'react'
import { Link } from 'react-router-dom'
import './nav.css'
import logo from './images/logo.png'
import audio from './sabji.mp3'
import Cart from './Cart'
import { useSelector } from 'react-redux'


export default function Nav() {

  const cartItems = useSelector((state) => state.cart.items);


  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);


   const playAudio = () => {
    new Audio(audio).play();
  }

  return (
    <div>
      
      
        
      <nav class="mynav   navbar navbar-expand-lg -body-tertiary">
  <div class="up container-fluid">
    <a class="logo navbar-brand" href="#"><img src={logo} onClick={playAudio}  alt="" className='logo' /></a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarScroll" aria-controls="navbarScroll" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarScroll">
      <ul class="my navbar-nav me-auto my-2 my-lg-0 navbar-nav-scroll" >
        <Link to='/' style={{textDecoration:'none ',}} >
        <li class="nav-item">
          <a class=" nav-link active">HOME</a>
        </li>
        </Link>
        
        <Link to='/About' style={{textDecoration:'none', }}>
        <li class="nav-item">
          <a class="nav-link active"  href="/About">ABOUT US</a>
        </li>
        </Link>
        <Link to='/Seller' style={{textDecoration:'none'}}>
        <li className="nav-item">
          <a className="nav-link active"  href="#">BE A SELLER</a>
        </li>
        </Link>
       
      </ul>
    


        <Link to='/cart'>
      
         
        <div className="cart-icon">
        <img
          src="https://cdn-icons-png.flaticon.com/512/1170/1170678.png"
          alt="Cart Icon"
          className="cart-image"
        />
        {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
      </div>
      </Link>
      <Link to='/Login'> 
  <button className="btn " type="button" >
    Login
  </button>
  </Link>


    </div>
    
  </div>
</nav>
     
    </div>
  )
}
