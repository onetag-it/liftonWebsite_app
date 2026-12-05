import React from 'react';
import Navbar from '../common/navbar';
import Footer from '../common/Footer';

export default function Layout({ children }) {
  return (
    <div>
      <Navbar />
      <main style={{ minHeight: '60vh' }}>{children}</main>
      <Footer />
    </div>
  );
}
