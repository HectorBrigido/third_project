import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { ThemeProvider } from 'styled-components';
import { store } from '../../redux/store';
import { theme } from '../../styles/theme';
import ProductCard from './productCard';

// Mock de un producto
const mockProduct = {
  id: "test-product",
  titulo: "Producto de Prueba",
  imagen: "test.jpg",
  precio: 999
};

describe('ProductCard', () => {
  it('debería renderizar el título del producto correctamente', () => {
    render(
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <ProductCard product={mockProduct} />
        </ThemeProvider>
      </Provider>
    );

    // Buscamos el elemento que contiene el título del producto
    const titleElement = screen.getByText(/Producto de Prueba/i);
    
    // Verificamos que el elemento exista en el documento
    expect(titleElement).toBeInTheDocument();
  });
});
