import React, { useState, useEffect } from 'react';
import "./Cart.css";
import Sneaker1 from "../assets/images/sneaker1.jpg"

function Cart() {
  const [cartItems, setCartitems] = useState([]);

  
const fetchCart = async () => {
    try {
      const res = await fetch("http://localhost:5000/cart");
      const json = await res.json();
      setCartItems(json);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);



  return (
    <div>
      <h1>Items Added to Cart (0):</h1>

      <div className="cart-container">

          <ul className="cart-list">
            <li className="cart-item">image</li>
            <li className="cart-item">price</li>
            <li className="cart-item">quantity</li>
            <li className="cart-item">total</li>
          </ul>
          {/* <hr /> */}

          {
            cartItems.map( (item)=>(
              <ul className="cart-list" key={item.id}>
            <li className="cart-item">
              <img src={item.image} alt="icon"  />
            </li>
            <li className="cart-item">{item.price}RS</li>
            <li className="cart-item">{item.quantity}</li>
            <li className="cart-item">{item.price * item.quantit}</li>
          </ul>
            ))
          }

          
          {/* <hr /> */}

      </div>
    </div>
  )
}

export default Cart