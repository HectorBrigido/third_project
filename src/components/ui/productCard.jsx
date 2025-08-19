import styled from 'styled-components';
import { useDispatch } from 'react-redux';
import { agregarAlCarrito } from '../../redux/slices/cartSlice';

// --- Styled Components para la tarjeta ---
const CardContainer = styled.div`
  background-color: #f9f9f9;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
`;

const ProductImage = styled.img`
  width: 100%;
  height: auto;
`;

const CardDetails = styled.div`
  padding: 1rem;
  background-color: ${({ theme }) => theme.colors.main};
  color: ${({ theme }) => theme.colors.white};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex-grow: 1; /* Para que ocupe el espacio restante */
`;

const ProductTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
`;

const ProductPrice = styled.p`
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const AddToCartButton = styled.button`
  /* Reutilizamos el estilo del botón que definimos antes */
  border: 2px solid ${({ theme }) => theme.colors.white};
  background-color: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.main};
  padding: 0.5rem 1rem;
  text-transform: uppercase;
  border-radius: 2rem;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s;
  font-weight: 600;
  margin-top: auto; /* Empuja el botón al final */

  &:hover {
    background-color: ${({ theme }) => theme.colors.main};
    color: ${({ theme }) => theme.colors.white};
  }
`;

// --- Componente Funcional ---
const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    // Despachamos la acción con el producto como payload
    dispatch(agregarAlCarrito(product));
  };

  return (
    <CardContainer>
      <ProductImage src={product.imagen} alt={product.titulo} />
      <CardDetails>
        <ProductTitle>{product.titulo}</ProductTitle>
        <ProductPrice>${product.precio.toLocaleString('es-MX')}</ProductPrice>
        <AddToCartButton onClick={handleAddToCart}>
          Agregar al carrito
        </AddToCartButton>
      </CardDetails>
    </CardContainer>
  );
};

export default ProductCard;
