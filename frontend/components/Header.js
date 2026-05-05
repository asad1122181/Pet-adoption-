import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Logo from "../public/img/header/logo.svg";
import { useRouter } from "next/router";

const Header = () => {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    // Check for user in localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem('user');
    setUser(null);
    router.push('/');
  };

  return (
    <header className="py-6 lg:absolute lg:w-full lg:left-0 z-10">
      <div className="container mx-auto flex flex-col gap-y-6 lg:flex-row h-full justify-between items-center relative">
        {/* logo */}
        <Link href="/">
          <Image src={Logo} alt="Logo" />
        </Link>
        {/* nav */}
        <nav className="text-xl flex gap-x-4 lg:gap-x-12 items-center">
          <Link href="/" className="hover:text-orange transition-all">Home</Link>
          <Link href="/services" className="hover:text-orange transition-all">Services</Link>
          <Link href="/about" className="hover:text-orange transition-all">About</Link>
          <Link href="/blog" className="hover:text-orange transition-all">Blog</Link>
          <Link href="/contact" className="hover:text-orange transition-all">Contact</Link>
        </nav>
        {/* button / user info */}
        <div className="flex items-center gap-x-6">
          {user ? (
            <div className="flex items-center gap-x-4">
              <span className="bg-white/40 backdrop-blur-sm px-4 py-2 rounded-full text-primary font-bold hidden lg:block border border-primary/10">
                Welcome, <span className="text-orange">{user.name}</span>
              </span>
              <button onClick={handleSignOut} className="text-orange hover:underline font-semibold">Sign out</button>
            </div>
          ) : (
            <Link href="/signup">
              <button className="btn btn-orange hover:scale-105 hover:shadow-lg transition-all duration-300">Sign up</button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
