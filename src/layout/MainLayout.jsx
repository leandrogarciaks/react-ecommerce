import React from "react";
import { Header } from "../components/Header/Header";
import { Footer } from "../components/Footer/Footer";
import { Container } from "../components/Container/Container";
import { Home } from "../pages/Home/Home";

export const MainLayout = ({ children }) => {
  return (
    <>
      <Header />

      <main className="pb-14">
        <Home />
        <Container>{children}</Container>
      </main>

      <Footer />
    </>
  );
};
