import styled from 'styled-components';
import { Link } from 'react-router-dom';

const ConfirmationContainer = styled.div`
  text-align: center;
  padding: 4rem 2rem;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  color: #4caf50; /* Verde para confirmación */
  margin-bottom: 1rem;
`;

const Message = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
`;

const StyledLink = styled(Link)`
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 0.5rem;
  background-color: ${({ theme }) => theme.colors.main};
  color: ${({ theme }) => theme.colors.white};
  font-size: 1.1rem;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #3a3a3a;
  }
`;

const PostCheckout = () => {
  return (
    <ConfirmationContainer>
      <Title>¡Gracias por tu compra!</Title>
      <Message>Tu pedido ha sido confirmado y se está procesando.</Message>
      <StyledLink to="/">Volver al Inicio</StyledLink>
    </ConfirmationContainer>
  );
};

export default PostCheckout;