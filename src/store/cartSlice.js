import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // Aquí guardaremos los productos del carrito
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Acción para agregar un producto
    addProduct: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find((item) => item.id === product.id);

      if (existingItem) {
        // Si el producto ya está en el carrito, incrementa la cantidad
        existingItem.quantity += 1;
      } else {
        // Si no está, lo agregamos con cantidad 1
        state.items.push({ ...product, quantity: 1 });
      }
    },
    // Acción para eliminar un producto del carrito
    removeProduct: (state, action) => {
      const productId = action.payload;
      state.items = state.items.filter((item) => item.id !== productId);
    },
    // Acción para decrementar la cantidad de un producto
    decrementQuantity: (state, action) => {
      const productId = action.payload;
      const existingItem = state.items.find((item) => item.id === productId);

      if (existingItem) {
        if (existingItem.quantity > 1) {
          existingItem.quantity -= 1;
        } else {
          // Si la cantidad es 1, lo eliminamos del carrito
          state.items = state.items.filter((item) => item.id !== productId);
        }
      }
    },
  },
});

// Exportamos las acciones para poder usarlas en los componentes
export const { addProduct, removeProduct, decrementQuantity } = cartSlice.actions;

// Exportamos el reducer para configurarlo en la store
export default cartSlice.reducer;
