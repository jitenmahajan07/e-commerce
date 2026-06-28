
import React, { useState } from 'react';
import axios from 'axios';
import './seller.css';
import seller from "./images/seller.jpg"  

export default function Seller() {
  const [info, setInfo] = useState({
    FullName: '',
    email: '',
    phoneNo: '',
    item: '',
    address: '',
    city: ''
  });


  const handleChange = (e) => {
    const { name, value } = e.target;
    setInfo({ ...info, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:1270/seller', info)
      .then((response) => {
        console.log('Successfully submitted', response);
        alert('Form submitted successfully!');
        setInfo({
          FullName: '',
          email: '',
          phoneNo: '',
          item: '',
          address: '',
          city: ''
        });
      })
      .catch((error) => {
        console.error('Error:', error);
        alert('An error occurred. Please try again.');
      });
  };

  return (

<>
<div style={{display:'flex', }}>
      

    <div className="seller-container">
      <h2>Seller Form</h2>
      <form onSubmit={handleSubmit} className="seller-form">
        <input
          type="text"
          placeholder="Enter your full name"
          name="FullName"
          value={info.FullName}
          onChange={handleChange}
          className="input-field"
          required

        />
        <input
          type="email"
          placeholder="Enter your email"
          name="email"
          value={info.email}
          onChange={handleChange}
          className="input-field"
          required
        />
        <input
          type="number"
          placeholder="Enter your mobile number"
          name="phoneNo"
          value={info.phoneNo}
          onChange={handleChange}
          className="input-field"
          required
        />
        <input
          type="text"
          placeholder="Enter the item"
          name="item"
          value={info.item}
          onChange={handleChange}
          className="input-field"
          required
        />
        <input
          type="text"
          placeholder="Enter your address"
          name="address"
          value={info.address}
          onChange={handleChange}
          className="input-field"
          required
        />
        <input
          type="text"
          placeholder="Enter your city"
          name="city"
          value={info.city}
          onChange={handleChange}
          className="input-field"
          required
        />
        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>
    </div>
    <div style={{ width:'700px', marginRight:'80px', marginTop:'50px', height:'500px'}}>   <img src={seller} alt="" style={{height:'450px'}} />    </div>

    </div>
    </>
  );
}


