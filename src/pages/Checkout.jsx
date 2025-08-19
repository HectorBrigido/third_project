import React from 'react';
import styled from 'styled-components';

const CheckoutContainer = styled.div`
  padding: 2rem;
`;

const Title = styled.h2`
  font-size: 2rem;
  color: ${({ theme }) => theme.colors.main};
  margin-bottom: 1.5rem;
  text-align: center;
`;

const Checkout = () => {
  return (
    <CheckoutContainer>
      <Title>Proceso de Pago</Title>
      <p>Aquí iría el formulario de pago.</p>
    </CheckoutContainer>
  );
};

export default Checkout;