import React from 'react';
import Navbar from '../common/navbar.jsx';
import Footer from '../common/Footer.jsx';

export default function Layout({ children }) {
  return (
    <div>
      <Navbar />
      <main style={{ minHeight: '60vh' }}>{children}</main>
      <Footer />
    </div>
  );
}
