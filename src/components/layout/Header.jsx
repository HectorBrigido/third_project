import { useSelector } from 'react-redux';
import { Link, NavLink } from 'react-router-dom';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  background-color: ${({ theme }) => theme.colors.main};
  color: ${({ theme }) => theme.colors.white};
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 5px rgba(0,0,0,0.2);
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: 700;
  text-transform: uppercase;
`;

const Nav = styled.nav`
  display: flex;
  gap: 1.5rem;
`;

const StyledNavLink = styled(NavLink)`
  font-size: 1rem;
  font-weight: 500;
  position: relative;
  padding: 0.5rem;

  &.active {
    color: ${({ theme }) => theme.colors.gray};
  }
`;

const CartLink = styled(StyledNavLink)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const CartCount = styled.span`
  background-color: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.main};
  border-radius: 50%;
  padding: 0.1rem 0.4rem;
  font-size: 0.8rem;
  font-weight: 700;
`;

const Header = () => {
  const totalItems = useSelector((state) => state.cart.totalItems);

  return (
    <HeaderContainer>
      <Logo to="/">MiTienda</Logo>
      <Nav>
        <StyledNavLink to="/">Home</StyledNavLink>
        <CartLink to="/cart">
          Carrito <CartCount>{totalItems}</CartCount>
        </CartLink>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;