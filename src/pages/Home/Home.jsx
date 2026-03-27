import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import OpeningLoader from '../../components/common/OpeningLoader';
import Hero from './Hero';

const Home = () => {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <OpeningLoader setLoading={setLoading} />}
      </AnimatePresence>

      <main className={`${loading ? 'h-screen overflow-hidden' : 'min-h-screen'}`}>
        <Hero />
        {/* Other Sections */}
      </main>
    </>
  );
};

export default Home;