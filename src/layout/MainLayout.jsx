import React from 'react';
import { Header } from '../components/Header/Header';
import { Footer } from '../components/Footer/Footer';
import { Container } from '../components/Container/Container';

export const MainLayout = ({ children }) => {
  return (
    <>
      <Header />

      <main>
        <Container>{children}</Container>
      </main>

      <Footer />
    </>
  );
};
