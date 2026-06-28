import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './register.css';

export default function Register() {
  const [data, setData] = useState({
    username: '',
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post('http://localhost:1270/register', data)
      .then((response) => {
        setData({ username: '', email: '', password: '' });
        toast.success('Registration Successful!');
      })
      .catch((error) => {
        console.error('Register failed:', error);
        toast.error('Registration failed. Please check your details.');
      });
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="register-form">
        <h1>Register</h1>

        <div className="reg-field">
          <i className="login__icon fas fa-user"></i>
          <input
            type="text"
            className="R-input"
            placeholder="Username"
            name="username"
            value={data.username}
            onChange={handleChange}
            required
          />
        </div>

        <div className="reg-field">
          <i className="login__icon fas fa-envelope"></i>
          <input
            type="email"
            className="R-input"
            placeholder="E-mail address"
            name="email"
            value={data.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="reg-field">
          <i className="login__icon fas fa-lock"></i>
          <input
            type="password"
            className="R-input"
            placeholder="Password"
            name="password"
            value={data.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="button register__submit">
          <span className="button__text">Register Now</span>
          <i className="button__icon fas fa-chevron-right"></i>
        </button>

        <Link to="/Login">
          <button type="button" className="button go-login">
            <span className="button__text">Go to Login</span>
            <i className="button__icon fas fa-chevron-right"></i>
          </button>
        </Link>
      </form>
      <ToastContainer />
    </div>
  );
}
