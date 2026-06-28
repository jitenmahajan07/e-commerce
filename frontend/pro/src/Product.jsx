import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from './reducers/cartSlice';
import './product.css';

const Product = () => {
  const [products, setProducts] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:1270/api/product');
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  return (
    <div className="product-section">
      <div className="product-cards">
      {products && products.length > 0 && products.map((product) => (
  <div key={product.id} className="product-card">

    <img
      src={product.imgUrl || "/default-product.png"}
      alt={product.name}
      className="product-image"
    />

    <h3 className="product-name">{product.name}</h3>

    <p className="product-description">
      {product.description}
    </p>

    <p className="product-price">
      ₹{product.price} per kg
    </p>

    <button onClick={() => handleAddToCart(product)}>
      Add to Cart
    </button>

  </div>
))}
        
      </div>
    </div>
  );
};

export default Product;
