import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';

// --- Styled Components (similar to Login.jsx for consistency) ---
const RegisterContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 4rem 2rem;
  min-height: 70vh;
`;

const FormWrapper = styled.div`
  width: 100%;
  max-width: 400px;
  padding: 2.5rem;
  background-color: ${({ theme }) => theme.colors.gray};
  border-radius: 1rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  color: ${({ theme }) => theme.colors.main};
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 2rem;
  font-size: 2rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Input = styled.input`
  padding: 0.8rem 1rem;
  border: 1px solid #ccc;
  border-radius: 0.5rem;
  font-size: 1rem;
`;

const Button = styled.button`
  padding: 1rem;
  border: none;
  border-radius: 0.5rem;
  background-color: ${({ theme }) => theme.colors.main};
  color: ${({ theme }) => theme.colors.white};
  font-size: 1.1rem;
  font-weight: 600;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #3a3a3a;
  }
`;

const LoginLink = styled.p`
  margin-top: 1.5rem;
  text-align: center;
  font-size: 0.9rem;

  a {
    color: ${({ theme }) => theme.colors.main};
    font-weight: 600;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

// --- Componente ---
const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Las contraseñas no coinciden.');
      return;
    }
    // Aquí irá la lógica de registro real
    console.log({ name, email, password });
    alert('Registro exitoso (simulado). Ahora puedes iniciar sesión.');
    navigate('/login'); // Redirige a la página de login después del registro
  };

  return (
    <RegisterContainer>
      <FormWrapper>
        <Title>Crear Cuenta</Title>
        <Form onSubmit={handleSubmit}>
          <Input type="text" placeholder="Nombre Completo" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input type="email" placeholder="Correo Electrónico" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <Input type="password" placeholder="Confirmar Contraseña" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
          <Button type="submit">Registrarse</Button>
        </Form>
        <LoginLink>
          ¿Ya tienes una cuenta? <Link to="/login">Inicia sesión aquí</Link>
        </LoginLink>
      </FormWrapper>
    </RegisterContainer>
  );
};

export default Register;