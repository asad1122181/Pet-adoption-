import React, { useState } from "react";
import Image from "next/image";
import DogImg from "../public/img/newsletter/dog.png";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "loading", message: "Subscribing..." });

    try {
      const response = await fetch("http://localhost:3005/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setStatus({ type: "success", message: "Thank you for subscribing!" });
        setEmail("");
      } else {
        const data = await response.json();
        throw new Error(data.message || "Failed to subscribe");
      }
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Error subscribing" });
    }
  };

  return (
    <section>
      <div className="h-[800px] flex flex-1 flex-col lg:flex-row lg:h-[324px]">
        {/* input div */}
        <div className="bg-newsletterOrange bg-center bg-cover bg-no-repeat flex-1 flex flex-col justify-center items-center px-8 lg:px-0 h-full">
          <div>
            <h2 className="h2 mb-12 text-white">
              Subscribe & Get Pet <br /> Updates & News
            </h2>
            {/* input */}
            <form className="flex relative items-center flex-col" onSubmit={handleSubmit}>
              <div className="w-full relative flex items-center">
                <input
                  className="bg-transparent border-b-2 placeholder:text-white/80 text-white outline-none w-full pr-12 pb-2"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" disabled={status.type === 'loading'} className="absolute right-0 pb-2 text-white text-3xl hover:translate-x-1 transition-transform">
                  →
                </button>
              </div>
              {status.message && (
                <p className={`text-xs mt-2 self-start ${status.type === 'success' ? 'text-green-300' : 'text-red-300'}`}>
                  {status.message}
                </p>
              )}
            </form>
          </div>
        </div>
        {/* image div */}
        <div className="bg-newsletterYellow bg-center bg-no-repeat bg-cover flex-1 flex justify-center items-end h-full">
          <Image src={DogImg} alt="" />
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
