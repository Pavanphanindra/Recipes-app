import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import "./App.css"

function App() {
  var [receipe, setRecepie] = useState([])
  var [cart, setCart] = useState([])
  var [show, setshow] = useState(false)

  async function fetchData() {
    var result = await fetch("https://dummyjson.com/recipes")
    var response = await result.json()
    setRecepie(response.recipes)
    console.log(response.recipes);
    
  }

  useEffect(function () {
    fetchData()
  }, [])

  function addToCart(product) {
    var exists = cart.find(function (item) {
      return item.id == product.id
    })
    if (exists) {
      toast.error(product.name + " is already in the cart")
    } else {
      setCart([...cart, product])
      toast.success(product.name + " added to the cart")
    }
  }

  function removeFromCart(product) {
    var updatedCart = cart.filter(function (item) {
      return item.id != product.id
    })
    setCart(updatedCart)
    toast.info(product.name + " removed from the cart")
  }

  function getTotalPrice() {
    var total = 0
    cart.forEach(function (item) {
      total += item.price
    })
    return total
  }

  return (
    <div className="app-container">
      <ToastContainer />
      
      <header className="header">
        <h1>🍲 Recipe Store</h1>
        <button className="cart-btn" onClick={ ()=> { setshow(!show) }}>
          🛒 Cart ({cart.length})
        </button>
      </header>

      <div className="recipe-list">
        {
          receipe.map(function (item) {
            return (
              <div key={item.id} className="recipe-card">
                <img className="recipe-img" src={item.image} alt={item.name} />
                <h2>{item.name}</h2>
                <button className="add-btn" onClick={function () { addToCart(item) }}>
                  Add to Cart
                </button>
              </div>
            )
          })
        }
      </div>

      {
        show ? (
          <div className="cart-container">
            <h2>Your Cart</h2>
            {
              cart.length > 0 ? (
                <div>
                  {
                    cart.map(function (item) {
                      return (
                        <div key={item.id} className="cart-item">
                          <img className="cart-img" src={item.image} alt={item.name} />
                          <div className="cart-info">
                            <h3>{item.name}</h3>
                            
                          </div>
                          <button className="remove-btn" onClick={function () { removeFromCart(item) }}>
                            ❌ Remove
                          </button>
                        </div>
                      )
                    })
                  }
                  <h3 className="total">Total Price: ${getTotalPrice()}</h3>
                </div>
              ) : (
                <p className="empty">Your cart is empty 🛒</p>
              )
            }
          </div>
        ) : null
      }
    </div>
  )
}

export default App
