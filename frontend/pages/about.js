import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const About = () => {
  return (
    <div className='max-w-[1440px] mx-auto overflow-hidden bg-cream min-h-screen flex flex-col'>
      <Header />
      <main className='flex-1 pt-[150px] lg:pt-[200px]'>
        <section className='container mx-auto py-12'>
          <h1 className='text-5xl lg:text-7xl font-bold mb-8 text-primary'>About Us</h1>
          <div className='flex flex-col lg:flex-row gap-12 items-center'>
            <div className='flex-1'>
              <p className='text-2xl mb-6'>
                We are dedicated to providing the best care for your pets. Our team of experts is passionate about animal wellness and happiness.
              </p>
              <p className='text-xl text-primary/80'>
                Founded in 2023, Petshop has grown from a small local clinic to a full-service wellness center. We believe that every pet deserves a healthy, happy life.
              </p>
            </div>
            <div className='flex-1 bg-orange/10 p-12 rounded-[66px]'>
              <h3 className='h2 mb-4 text-orange'>Our Mission</h3>
              <p className='text-xl'>
                To provide premium wellness solutions and a pet-first approach to healthcare, nutrition, and lifestyle.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
