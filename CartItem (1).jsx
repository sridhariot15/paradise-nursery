
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
} from '../redux/CartSlice';

function CartItem() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <h2>Your cart is empty!</h2>
      ) : (
        <>
          {cartItems.map(item => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <p>Unit Price: ${item.price}</p>
                <p>
                  Total: ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button onClick={() => dispatch(decreaseQuantity(item.id))}>
                  -
                </button>

                <span> {item.quantity} </span>

                <button onClick={() => dispatch(increaseQuantity(item.id))}>
                  +
                </button>

                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          <h2>Grand Total: ${totalAmount.toFixed(2)}</h2>

          <button onClick={() => alert('Coming Soon!')}>
            Checkout
          </button>

          <button onClick={() => window.location.href = '/plants'}>
            Continue Shopping
          </button>
        </>
      )}
    </div>
  );
}

export default CartItem;