import React, { useState } from 'react';
import './Login.css';
import { Link } from "react-router-dom";
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Login() {
    const [info, setInfo] = useState({
        username: "",
        password: "",
    });

    const handleChange = (e) => {
        setInfo({ ...info, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault(); 
        axios.post('http://localhost:1270/login', info)
            .then(response => {
				
				console.error('okkk', response);
                toast.success("Login successful!");		
            })
            .catch(error => {
                console.error('error', error);
                toast.error("Login failed. Please try again.");
            });
    };

    return (	
        <div>
            <div className="container">
                <form className="login" onSubmit={handleSubmit}>
                    <h1 style={{ marginBottom: '21px' }}>Login</h1>

                    <div className="login-field">
                        <i className="login__icon fas fa-user"></i>
                        <input 
                            type="text" 
                            className="l-input" 
                            placeholder="Username" 
                            name="username" 
                            value={info.username} 
                            onChange={handleChange} 
							required
                        />
                    </div>

                    <div className="login-field">
                        <i className="login__icon fas fa-lock"></i>
                        <input 
                            type="password" 
                            className="l-input" 
                            placeholder="Password" 
                            name="password" 
                            value={info.password} 
                            onChange={handleChange} 
                        />
                    </div>

                    <button type="submit" className="button login__submit">
                        <span className="button__text">Log In Now</span>
                        <i className="button__icon fas fa-chevron-right"></i>
                    </button>

                    <Link to="/Register">
                        <button type="button" className="button login__submit">
                            <span className="button__text">Register Now</span>
                            <i className="button__icon fas fa-chevron-right"></i>
                        </button>
                    </Link>
                </form>
                <ToastContainer />
            </div>
        </div>
    );
}
