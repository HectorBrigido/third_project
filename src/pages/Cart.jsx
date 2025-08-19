import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import { removeProduct, addProduct, decrementQuantity } from '../redux/slices/cartSlice';

const CartContainer = styled.div`
  padding: 2rem;
  max-width: 800px;
  margin: 2rem auto;
  background-color: ${({ theme }) => theme.colors.white};
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h2`
  font-size: 2rem;
  color: ${({ theme }) => theme.colors.main};
  margin-bottom: 1.5rem;
  text-align: center;
`;

const EmptyCartMessage = styled.p`
  text-align: center;
  font-size: 1.2rem;
  color: #666;
`;

const CartItemsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const CartItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray};
`;

const ItemDetails = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const ItemImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
`;

const ItemInfo = styled.div`
  h3 {
    font-weight: bold;
    margin: 0 0 0.5rem;
  }
  p {
    margin: 0;
    color: #555;
  }
`;

const ItemActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ActionButton = styled.button`
  padding: 0.5rem 0.75rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  background-color: #f0f0f0;
  cursor: pointer;
  font-weight: bold;
  &:hover {
    background-color: #e0e0e0;
  }
`;

const RemoveButton = styled(ActionButton)`
  background-color: #e53e3e;
  color: white;
  border-color: transparent;
  &:hover {
    background-color: #c53030;
  }
`;

const TotalContainer = styled.div`
  text-align: right;
  margin-top: 2rem;
  font-size: 1.5rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.main};
`;

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContainer>
      <Title>Tu Carrito de Compras</Title>
      {cartItems.length === 0 ? (
        <EmptyCartMessage>Tu carrito está vacío.</EmptyCartMessage>
      ) : (
        <>
          <CartItemsList>
            {cartItems.map((item) => (
              <CartItem key={item.id}>
                <ItemDetails>
                  <ItemImage src={item.image} alt={item.name} />
                  <ItemInfo>
                    <h3>{item.name}</h3>
                    <p>
                      ${item.price} x {item.quantity} ={' '}
                      <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                    </p>
                  </ItemInfo>
                </ItemDetails>
                <ItemActions>
                  <ActionButton onClick={() => dispatch(decrementQuantity(item.id))}>-</ActionButton>
                  <ActionButton onClick={() => dispatch(addProduct(item))}>+</ActionButton>
                  <RemoveButton onClick={() => dispatch(removeProduct(item.id))}>
                    Eliminar
                  </RemoveButton>
                </ItemActions>
              </CartItem>
            ))}
          </CartItemsList>
          <TotalContainer>
            Total: ${totalPrice.toFixed(2)}
          </TotalContainer>
        </>
      )}
    </CartContainer>
  );
};

export default Cart;