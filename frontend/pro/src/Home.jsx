import React from 'react';
import './home.css';
import { Link } from 'react-router-dom';
import fruit from './images/fruit.jpg';
import vegetables from './images/vegetables.jpg';
import offer from './images/offer.jpg';
import process from './images/process.png';
import face from './images/face2.jpg';

export default function Home() {
  return (
    <div>
      <div className='content'>
        <div className='mytext'>
          <h1>
            The first step towards health starts from <br />
            <span className='brand-name'>DR fresh</span>
          </h1>
          <Link to='/Product'><button className='order-btn'>Order Now !</button></Link>
        </div>

        <div className='face'>
          <img src={face} alt='' className='face-img' />
        </div>
      </div>

      <div className='cards'> 
        <Link to='/Fruits' className='card-link'>
          <div className='card'>
            <img src={fruit} className='card-img-top' alt='Fresh Fruits' />
            <div className='card-body'>
              <h2>Fresh Fruits</h2>
            </div>
          </div>
        </Link>

        <Link to='/Product' className='card-link'>
          <div className='card'>
            <img src={offer} className='card-img-top' alt='View Offers' />
            <div className='card-body'>
              <h2>View offers</h2>
            </div>
          </div>  
        </Link>

        <Link to='/Product' className='card-link'>
          <div className='card'>
            <img src={vegetables} className='card-img-top' alt='Fresh Vegetables' />
            <div className='card-body'>
              <h2>Fresh Vegetables</h2>
            </div>
          </div>
        </Link>
      </div>

      <div className='pro'>
        <img src={process} alt='' className='process-img' />
      </div>

      <div className='mahiti'>
        <div className='heading'>
          <h2>DR Fresh Success Stories</h2>
        </div>
        <div className='main'>
          <div className='number'>10,00,000+</div>
          <div className='number'>20,000+</div>
          <div className='number'>1,000+</div>
          <div className='number'>1,00,00,000+</div>
        </div>
        <div className='txt'>
          <div className='txts'>Happy Customers</div>
          <div className='txts'>Farmers Supported</div>
          <div className='txts'>Partners Onboarded</div>
          <div className='txts'>Orders Till Date</div>
        </div>
      </div>
    </div>
  );
}
