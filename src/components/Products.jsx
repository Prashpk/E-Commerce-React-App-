import React, { useEffect, useState } from 'react';
import "./Products.css";

import Designer from "../assets/images/Designer.png";

function Products() {

    const [data, setData] = useState([]);

    const gettingData = async() =>{
        try{
            // const result = await fetch("http://localhost:5000/items").then( (res)=> res.json()).then( (res)=>{
                
          const res = await fetch("http://localhost:5000/items");
          const json = await res.json();

            setData(json)
            // console.log("API Response:", json); // ✅ log her

        }catch(error){
            console.error(error);
        }
    };

    console.log(data);

    useEffect( ()=>{
        gettingData();
    }, []);

    const postToCart = async(item)=>{
      try{

        const res = await fetch("http://localhost:5000/cart", {
          method: "POST",
          headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        id: item.id,
        name: item.name,
        price: item.price || 0,
        quantity: 1, // default quantity
        image: item.image

      })
    });

    
if (!res.ok) {
      throw new Error("Failed to add item to cart");
    }
    
const result = await res.json();
    console.log("Added to cart:", result);
    alert(`${item.name} added to cart!`);
  }
    catch(error) {
    console.error(error);
  }
}


  return (
    <div>
        <h1>Products : </h1>
        <div className="productContainer">
{
  data.map((result) => (
    <div className="cards" key={result.id}>
      <div className="image">
        <img src={result.image || '/placeholder.png'} alt={result.name} />
      </div>
      <div>
        <h3>{result.name}</h3>
        <p>image description</p>
      </div>
      <button onClick={() => postToCart(result)}>Add to Cart</button>
    </div>
  ))
}
   
        </div>
    </div>
  )
}

export default Products