import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart, updateQuantity } from './reducers/cartSlice';
import { useNavigate } from 'react-router-dom';
import './cart.css';

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleCheckout = () => {
    
    navigate("/Payment ", { state: { subtotal } }); 
  }

  return (
    <div style={{ height: 'auto', padding: '26px' }}>
      <div className="cart-container">
        <h2>Cart</h2>
        {cartItems.length === 0 ? (
          <p>No items in cart.</p>
        ) : (
          <div>
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img
                  src={item?.imgUrl}
                  style={{ height: '80px', width: '80px', marginLeft: '32px' }}
                  alt={item.name}
                />
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>Price: ₹{item.price}</p>
                  <p>Total: ₹{(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <div className="cart-actions">
                  <button
                    className="quantity-button"
                    onClick={() => dispatch(updateQuantity({ id: item.id, amount: -1 }))}
                  >
                    -
                  </button>
                  <p>Quantity: {item.quantity}</p>  
                  <button
                    className="quantity-button"
                    onClick={() => dispatch(updateQuantity({ id: item.id, amount: 1 }))}
                  >
                    +
                  </button>
                  <button onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
                </div>
              </div>
            ))}
            <h3 className="cart-subtotal">Subtotal: ₹{subtotal.toFixed(2)}</h3>
            <button className="clear-cart-btn" onClick={() => dispatch(clearCart())}>
              Clear Cart
            </button>
            <button className="checkout-btn" onClick={handleCheckout} >
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
