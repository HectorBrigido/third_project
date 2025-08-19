import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import styled from 'styled-components';

const AppContainer = styled.div`
  font-family: ${({ theme }) => theme.fonts.body};
  color: ${({ theme }) => theme.colors.text};
  background-color: ${({ theme }) => theme.colors.background};
  min-height: 100vh;
`;

const Header = styled.header`
  background-color: ${({ theme }) => theme.colors.main};
  padding: 1rem 2rem;
  color: ${({ theme }) => theme.colors.white};
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  h1 {
    margin: 0;
    font-size: 1.8rem;
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: 1.5rem;

  a {
    color: ${({ theme }) => theme.colors.white};
    text-decoration: none;
    font-size: 1.1rem;
    font-weight: 600;
    padding: 0.5rem;
    border-radius: 0.3rem;
    transition: background-color 0.2s;

    &:hover {
      background-color: rgba(255, 255, 255, 0.2);
    }
  }
`;

const MainContent = styled.main`
  padding: 2rem;
`;

const Layout = () => {
  return (
    <AppContainer>
      <Header>
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          <h1>Mi E-commerce</h1>
        </Link>
        <Nav>
          <Link to="/">Inicio</Link>
          <Link to="/login">Login</Link>
          <Link to="/cart">Carrito</Link>
        </Nav>
      </Header>
      <MainContent>
        {/* Esta es la parte más importante. Aquí se renderizan las rutas hijas. */}
        <Outlet />
      </MainContent>
    </AppContainer>
  );
};

export default Layout;