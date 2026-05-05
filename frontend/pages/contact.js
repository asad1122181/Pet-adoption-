import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: 'Sending...' });

    try {
      const response = await fetch('http://localhost:3005/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({ type: 'success', message: 'Message sent successfully!' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className='max-w-[1440px] mx-auto overflow-hidden bg-cream min-h-screen flex flex-col'>
      <Header />
      <main className='flex-1 pt-[150px] lg:pt-[200px]'>
        <section className='container mx-auto py-12'>
          <h1 className='text-5xl lg:text-7xl font-bold mb-12 text-primary'>Contact Us</h1>
          <div className='flex flex-col lg:flex-row gap-16'>
            <div className='flex-1'>
              <form onSubmit={handleSubmit} className='flex flex-col gap-6'>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name" 
                  required
                  className='bg-white h-[62px] px-8 rounded-full outline-none border border-primary/10' 
                />
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email" 
                  required
                  className='bg-white h-[62px] px-8 rounded-full outline-none border border-primary/10' 
                />
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message" 
                  required
                  className='bg-white h-[200px] p-8 rounded-[40px] outline-none border border-primary/10'
                ></textarea>
                <button type="submit" className='btn btn-orange w-full lg:w-max hover:scale-105 hover:shadow-lg transition-all duration-300' disabled={status.type === 'loading'}>
                  {status.type === 'loading' ? 'Sending...' : 'Send Message'}
                </button>
                {status.message && (
                  <div className={`text-sm ${status.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                    {status.message}
                  </div>
                )}
              </form>
            </div>
            <div className='lg:w-[400px]'>
              <div className='bg-primary text-white p-10 rounded-[66px] h-full'>
                <h3 className='text-3xl font-bold mb-8'>Get in touch</h3>
                <div className='flex flex-col gap-6 text-xl'>
                  <div>
                    <div className='text-orange font-bold uppercase text-sm mb-1'>Address</div>
                    <div>123 Pet Street, Animal City, PC 45678</div>
                  </div>
                  <div>
                    <div className='text-orange font-bold uppercase text-sm mb-1'>Phone</div>
                    <div>+1 (234) 567-8910</div>
                  </div>
                  <div>
                    <div className='text-orange font-bold uppercase text-sm mb-1'>Email</div>
                    <div>hello@petshop.com</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
