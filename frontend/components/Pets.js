import React, { useState, useEffect } from "react";
import Image from "next/image";
import Badge from "../public/img/pets/badge.svg";

const Pets = () => {
  const [pets, setPets] = useState([]);
  const [petDetails, setPetDetails] = useState(null);
  const [petIndex, setPetIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const response = await fetch("http://localhost:3005/pets");
        const data = await response.json();
        setPets(data);
        if (data.length > 0) {
          setPetDetails(data[0]);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching pets:", error);
        setLoading(false);
      }
    };
    fetchPets();
  }, []);

  const getPetDetails = (id) => {
    const pet = pets.find((pet) => pet.id === id);
    setPetDetails(pet);
  };

  const [adoptionForm, setAdoptionForm] = useState({
    userName: '',
    email: '',
    message: ''
  });
  const [adoptionStatus, setAdoptionStatus] = useState({ type: '', message: '' });

  const handleAdoptSubmit = async (e) => {
    e.preventDefault();
    setAdoptionStatus({ type: 'loading', message: 'Submitting...' });

    try {
      const response = await fetch('http://localhost:3005/adopt', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...adoptionForm,
          petId: petDetails.id
        }),
      });

      if (response.ok) {
        setAdoptionStatus({ type: 'success', message: 'Request sent! We will contact you soon.' });
        setAdoptionForm({ userName: '', email: '', message: '' });
      } else {
        throw new Error('Failed to submit');
      }
    } catch (error) {
      setAdoptionStatus({ type: 'error', message: 'Failed to submit. Try again.' });
    }
  };

  if (loading) {
    return <div className="text-white text-center py-20">Loading pets...</div>;
  }

  if (pets.length === 0) {
    return null;
  }

  return (
    <section className="bg-pets bg-center py-6 overflow-hidden">
      <div className="flex flex-col lg:flex-row">
        {/* badge */}
        <div className="hidden xl:flex xl:w-[30%] xl:pl-[160px]">
          <div className="flex flex-col items-center">
            <Image src={Badge} width={230} height={227} alt="" />
            {/* Adoption Form */}
            <div className="mt-8 bg-white/10 backdrop-blur-md p-6 rounded-[30px] border border-white/20 w-full max-w-[280px]">
              <h3 className="text-white text-xl font-bold mb-4">Adopt {petDetails?.name}</h3>
              <form onSubmit={handleAdoptSubmit} className="flex flex-col gap-3">
                <input 
                  type="text" 
                  placeholder="Your Name"
                  required
                  value={adoptionForm.userName}
                  onChange={(e) => setAdoptionForm({...adoptionForm, userName: e.target.value})}
                  className="bg-white/20 border border-white/30 rounded-full px-4 py-2 text-white placeholder:text-white/60 outline-none text-sm"
                />
                <input 
                  type="email" 
                  placeholder="Your Email"
                  required
                  value={adoptionForm.email}
                  onChange={(e) => setAdoptionForm({...adoptionForm, email: e.target.value})}
                  className="bg-white/20 border border-white/30 rounded-full px-4 py-2 text-white placeholder:text-white/60 outline-none text-sm"
                />
                <textarea 
                  placeholder="Why do you want to adopt?"
                  required
                  value={adoptionForm.message}
                  onChange={(e) => setAdoptionForm({...adoptionForm, message: e.target.value})}
                  className="bg-white/20 border border-white/30 rounded-2xl px-4 py-2 text-white placeholder:text-white/60 outline-none text-sm h-20 resize-none"
                ></textarea>
                <button type="submit" className="bg-orange text-white rounded-full py-2 font-bold hover:bg-orange-600 transition-all text-sm">
                  {adoptionStatus.type === 'loading' ? 'Sending...' : 'Send Request'}
                </button>
                {adoptionStatus.message && (
                  <div className={`text-xs text-center ${adoptionStatus.type === 'success' ? 'text-green-300' : 'text-red-300'}`}>
                    {adoptionStatus.message}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
        {/* pets */}
        <div className="flex-1 flex flex-col lg:flex-row">
          {/* pet detail */}
          <div className="lg:w-[30%] flex flex-col justify-center items-end pb-6 lg:py-2 mx-auto lg:mx-0">
            <div className="text-center text-white">
              {/* category */}
              <div className="text-[32px] capitalize">
                {petDetails?.breed}
              </div>
              {/* name */}
              <div className="uppercase text-[17px] mb-1">
                ({petDetails?.name})
              </div>
              {/* image */}
              <div className="w-[150px] h-[150px] mx-auto lg:mx-0 border-4 border-white rounded-full overflow-hidden">
                <Image 
                  src={petDetails?.imageUrl} 
                  width={150} 
                  height={150} 
                  alt="" 
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          {/* pet list */}
          <div className="relative lg:w-[60%] flex-1 flex flex-wrap items-center">
            <div className="flex flex-wrap gap-4 justify-center lg:justify-end lg:-mr-6">
              {pets.map((pet, index) => {
                return (
                  <div
                    onClick={() => {
                      getPetDetails(pet.id);
                      setPetIndex(index);
                    }}
                    className="cursor-pointer relative"
                    key={index}
                  >
                    {/* overlay */}
                    <div
                      className={`w-full h-full absolute rounded-full ${
                        petIndex === index
                          ? "border-2 border-white"
                          : "bg-black/40"
                      }`}
                    ></div>
                    <Image
                      src={pet.imageUrl}
                      width={95}
                      height={95}
                      alt=""
                      draggable="false"
                      className="rounded-full"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pets;
