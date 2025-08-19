import styled from 'styled-components';
import React, { useState, useEffect } from 'react';
import productsData from '../data/productos.json';
import { useDispatch } from 'react-redux';
import { addProduct } from '../redux/slices/cartSlice';


// --- Styled Components ---
const HomeContainer = styled.div`
  text-align: center;
  padding: 2rem;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  color: ${({ theme }) => theme.colors.main};
  margin-bottom: 2rem;
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 2rem;
  justify-items: center;
`;

const ProductCard = styled.div`
  background-color: ${({ theme }) => theme.colors.white};
  border: 1px solid ${({ theme }) => theme.colors.gray};
  border-radius: 8px;
  padding: 1.5rem;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
`;

const ProductImage = styled.img`
  max-width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 4px;
  margin-bottom: 1rem;
`;

const ProductName = styled.h3`
  font-size: 1.2rem;
  margin: 0.5rem 0;
  color: ${({ theme }) => theme.colors.text};
`;

const ProductPrice = styled.p`
  font-size: 1.1rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.main};
  margin: 0.5rem 0 1rem;
`;

const AddToCartButton = styled.button`
  background-color: ${({ theme }) => theme.colors.main};
  color: ${({ theme }) => theme.colors.white};
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  text-transform: uppercase;
  transition: background-color 0.2s;

  &:hover {
    background-color: #3a3a3a;
  }
`;

// --- Component ---
const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    // Simula una pequeña demora de carga, como si viniera de una API
    setTimeout(() => {
      setProducts(productsData);
      setLoading(false);
    }, 500); // 500ms de demora
  }, []);

  const handleAddToCart = (product) => {
    dispatch(addProduct(product));
  };

  return (
    <HomeContainer>
      <Title>Nuestros Productos</Title>
      {loading ? (
        <p>Cargando productos...</p>
      ) : (
        <ProductGrid>
          {products.map((product) => (
            <ProductCard key={product.id}>
              <ProductImage
                src={product.image}
                alt={product.name}
              />
              <ProductName>{product.name}</ProductName>
              <ProductPrice>${(product.price || 0).toLocaleString()}</ProductPrice>
              <AddToCartButton onClick={() => handleAddToCart(product)}>Agregar al Carrito</AddToCartButton>
            </ProductCard>
          ))}
        </ProductGrid>
      )}
    </HomeContainer>
  );
};

export default Home;
