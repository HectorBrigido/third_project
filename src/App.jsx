import React from 'react';
import { ThemeProvider } from 'styled-components';
import { theme } from './styles/theme';
import AppRouter from './routes/AppRouter';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <AppRouter />
    </ThemeProvider>
  );
}

export default App;
