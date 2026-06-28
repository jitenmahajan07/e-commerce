import Login from './Login'
import './App.css';
import Nav from './Nav';
import {  Routes, Route } from "react-router-dom";
import Register from './Register';
import Home from './Home';
import Footer from './Footer';
import About from './About';
import Product from './Product';
import Fruits from './Fruits';
import Seller from './Seller';
import Cart from './Cart';
import Payment from './Payment';
import Details from './details';
function App() {
  return (
    <div className="App">
      <Nav/>
    <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path="/Login" element={<Login/>} /> 
    <Route path="/Register" element={<Register/>} /> 
    <Route path="/About" element={<About/>} /> 
    <Route path="/Product" element={<Product/>} /> 
    <Route path="/Fruits" element={<Fruits/>} /> 
    <Route path="/Seller" element={<Seller/>} /> 
    <Route path="/Cart" element={<Cart/>} /> 
    <Route path="/Payment" element={<Payment/>} /> 
    <Route path="/deatails" element={<Details/>} /> 

   


    </Routes>
     
    <Footer/>


    </div>
  );
}

export default App;
