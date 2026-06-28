import React, { useState } from 'react';
import { useLocation, useNavigate, } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import './payment.css';  
import {  useDispatch } from 'react-redux';


const Payment = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
  const location = useLocation();
  const { subtotal } = location.state || {}; 
  const [paymentMethod, setPaymentMethod] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');

  


  const generateReceipt = () => {
    const doc = new jsPDF();
    doc.text('Receipt', 20, 10);
    doc.text(`Payment Method: ${paymentMethod}`, 20, 20);
    doc.text(`Subtotal: ₹${subtotal.toFixed(2)}`, 20, 30); 
    doc.text('Thank you for your purchase!', 20, 40);

    doc.save('receipt.pdf');
  };

  const handlePayment = () => {
    if (paymentMethod === 'Credit Card' || paymentMethod === 'Debit Card') {
      if (!cardNumber || !expiryDate || !cvv) {
        alert('Please fill in all card details!');
        return;
      }
    }

    if (paymentMethod) {
      alert('Payment successful!');
      generateReceipt();
     
        navigate("/");
    } else {
      alert('Please select a payment method!');
    }

  };

  return (
    <div className="payment-container">
      <h2>Payment Options</h2>
      <div>
        <label>Select Payment Method:</label>
        <div>
          <input
            type="radio"
            name="paymentMethod"
            value="Credit Card"
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <label>Credit Card</label>
        </div>
        <div>
          <input
            type="radio"
            name="paymentMethod"
            value="Debit Card"
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <label>Debit Card</label>
        </div>
        <div>
          <input
            type="radio"
            name="paymentMethod"
            value="Cash on Delivery"
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <label>Cash on Delivery</label>
        </div>
      </div>

      {(paymentMethod === 'Credit Card' || paymentMethod === 'Debit Card') && (
        <div className="card-details">
          <div>
            <label>Card Number:</label>
            <input
              type="number"
              placeholder="Enter card number"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
            />
          </div>
          <div>
            <label>Expiry Date:</label>
            <input
              type="date"
              placeholder="MM/YY"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
            />
          </div>
          <div>
            <label>CVV:</label>
            <input
              type="number"
              placeholder="CVV"
              value={cvv}
              onChange={(e) => setCvv(e.target.value)}
            />
          </div>
        </div>
      )}

      <button className="payment-btn" onClick={handlePayment}>
        Make Payment
      </button>
    </div>
  );
};

export default Payment;
