import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useRouter } from 'next/router';
import Link from 'next/link';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: 'Signing up...' });

    try {
      const response = await fetch('http://localhost:3005/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        // Success - store user info in localStorage for simple auth
        localStorage.setItem('user', JSON.stringify({ name: data.name, email: data.email }));
        setStatus({ type: 'success', message: 'Signed up successfully!' });
        
        // Redirect to home after short delay
        setTimeout(() => {
          router.push('/');
        }, 1500);
      } else {
        throw new Error(data.message || 'Signup failed');
      }
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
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
      <main className='flex-1 pt-[150px] lg:pt-[200px] flex items-center justify-center'>
        <section className='container mx-auto py-12 flex flex-col items-center'>
          <div className='bg-white p-12 rounded-[66px] shadow-sm border border-primary/5 w-full max-w-[500px]'>
            <h1 className='text-4xl font-bold mb-8 text-primary text-center'>Create Account</h1>
            <form onSubmit={handleSubmit} className='flex flex-col gap-6'>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name" 
                required
                className='bg-cream/30 h-[62px] px-8 rounded-full outline-none border border-primary/10' 
              />
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address" 
                required
                className='bg-cream/30 h-[62px] px-8 rounded-full outline-none border border-primary/10' 
              />
              <input 
                type="password" 
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password (min 6 characters)" 
                required
                minLength={6}
                className='bg-cream/30 h-[62px] px-8 rounded-full outline-none border border-primary/10' 
              />
              <button type="submit" className='btn btn-orange w-full' disabled={status.type === 'loading'}>
                {status.type === 'loading' ? 'Processing...' : 'Sign Up'}
              </button>
              {status.message && (
                <div className={`text-sm text-center ${status.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                  {status.message}
                </div>
              )}
              <p className='text-center text-primary/60 mt-4'>
                Already have an account? <Link href="/login" className='text-orange font-bold hover:underline'>Login</Link>
              </p>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Signup;
