import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Blog = () => {
  const posts = [
    { title: "Choosing the right diet for your cat", date: "May 10, 2023", excerpt: "Nutrition is the foundation of health for your feline friend..." },
    { title: "Top 5 grooming tips for long-haired dogs", date: "May 15, 2023", excerpt: "Maintaining a healthy coat requires regular attention and the right tools..." },
    { title: "Understanding pet anxiety during storms", date: "May 20, 2023", excerpt: "Many pets experience stress during loud weather events. Here is how to help..." },
  ];

  return (
    <div className='max-w-[1440px] mx-auto overflow-hidden bg-cream min-h-screen flex flex-col'>
      <Header />
      <main className='flex-1 pt-[150px] lg:pt-[200px]'>
        <section className='container mx-auto py-12'>
          <h1 className='text-5xl lg:text-7xl font-bold mb-12 text-primary'>Our Blog</h1>
          <div className='grid grid-cols-1 gap-12'>
            {posts.map((post, index) => (
              <div key={index} className='bg-white p-8 rounded-[40px] border border-primary/10 hover:shadow-xl transition-all cursor-pointer'>
                <div className='text-orange font-medium mb-2'>{post.date}</div>
                <h2 className='text-3xl font-bold mb-4'>{post.title}</h2>
                <p className='text-xl mb-6 text-primary/70'>{post.excerpt}</p>
                <button className='text-primary font-bold hover:text-orange transition-all'>Read More →</button>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
