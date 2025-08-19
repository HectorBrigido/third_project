import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeProduct, addProduct, decrementQuantity } from '../store/cartSlice';

export const Carrito = () => {
  // Obtenemos los items del carrito desde el estado de Redux
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // Calculamos el precio total
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="border p-4 mt-4">
      <h2 className="text-2xl font-bold mb-4">Carrito de Compras</h2>
      {cartItems.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div key={item.id} className="flex justify-between items-center mb-4 border-b pb-2">
              <div>
                <h3 className="font-bold">{item.name}</h3>
                <p>${item.price} x {item.quantity} = ${item.price * item.quantity}</p>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => dispatch(decrementQuantity(item.id))}
                  className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-1 px-2 rounded"
                >
                  -
                </button>
                <button 
                  onClick={() => dispatch(addProduct(item))}
                  className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-1 px-2 rounded"
                >
                  +
                </button>
                <button
                  onClick={() => dispatch(removeProduct(item.id))}
                  className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
          <div className="text-right mt-4">
            <h3 className="text-xl font-bold">Total: ${totalPrice.toFixed(2)}</h3>
          </div>
        </div>
      )}
    </div>
  );
};
