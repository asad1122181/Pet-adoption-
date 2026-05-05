import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ServicesList from '../components/Services';

const ServicesPage = () => {
  return (
    <div className='max-w-[1440px] mx-auto overflow-hidden bg-cream min-h-screen flex flex-col'>
      <Header />
      <main className='flex-1 pt-[100px]'>
        <ServicesList />
        <section className='container mx-auto py-12'>
          <h2 className='h2 mb-8'>Why Choose Us?</h2>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
            <div className='bg-white p-8 rounded-3xl shadow-sm'>
              <h4 className='text-2xl font-bold mb-4 text-primary'>Expert Staff</h4>
              <p>Our veterinarians and groomers are among the best in the industry, with years of specialized experience.</p>
            </div>
            <div className='bg-white p-8 rounded-3xl shadow-sm'>
              <h4 className='text-2xl font-bold mb-4 text-primary'>Premium Care</h4>
              <p>We only use high-quality products and state-of-the-art medical equipment for all treatments.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;
