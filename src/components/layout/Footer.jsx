import styled from 'styled-components';

const FooterContainer = styled.footer`
  background-color: ${({ theme }) => theme.colors.mainLight};
  color: ${({ theme }) => theme.colors.white};
  text-align: center;
  padding: 1rem;
  margin-top: 2rem;
`;

const Footer = () => {
  return (
    <FooterContainer>
      <p>&copy; 2024 MiTienda. Todos los derechos reservados.</p>
    </FooterContainer>
  );
};

export default Footer;