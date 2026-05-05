import React, { useState } from 'react';

const ServiceModal = ({ service, onClose }) => {
  const [formData, setFormData] = useState({
    userName: '',
    email: '',
    itemName: '',
    breed: '',
    style: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });

  const pharmacyItems = ['Vitamins', 'Pet Snacks', 'Pain Relief', 'First Aid Kit'];
  const clothItems = ['Winter Jacket', 'Cute T-Shirt', 'Pet Scarf', 'Cool Bandana'];
  const haircutStyles = [
    { name: 'Classic Trim', price: 25 },
    { name: 'Puppy Cut', price: 35 },
    { name: 'Teddy Bear Cut', price: 45 },
    { name: 'Lion Cut', price: 60 }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: 'Processing...' });

    const isBooking = service.name === 'Breed-specific Haircuts';
    const endpoint = isBooking ? 'bookings' : 'orders';
    
    let payload = {
      userName: formData.userName,
      email: formData.email,
    };

    if (isBooking) {
      const style = haircutStyles.find(s => s.name === formData.style);
      payload = { ...payload, breed: formData.breed, style: formData.style, charge: style?.price || 0 };
    } else {
      payload = { ...payload, serviceType: service.name, itemName: formData.itemName, paymentMethod: 'Cash on Delivery' };
    }

    try {
      const response = await fetch(`http://localhost:3005/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setStatus({ type: 'success', message: 'Success! We will contact you soon.' });
        setTimeout(() => onClose(), 2000);
      } else {
        throw new Error('Failed to process');
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Error! Please try again.' });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-cream w-full max-w-md rounded-[50px] p-8 relative border-2 border-primary/10 shadow-2xl">
        <button onClick={onClose} className="absolute top-6 right-6 text-2xl text-primary/50 hover:text-primary transition-all">&times;</button>
        
        <h2 className="text-3xl font-bold text-primary mb-2">{service.name}</h2>
        <p className="text-primary/60 mb-6 text-sm">Please fill out the details below.</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input 
            type="text" placeholder="Your Name" required
            onChange={(e) => setFormData({...formData, userName: e.target.value})}
            className="bg-white h-12 px-6 rounded-full outline-none border border-primary/10 text-sm"
          />
          <input 
            type="email" placeholder="Your Email" required
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="bg-white h-12 px-6 rounded-full outline-none border border-primary/10 text-sm"
          />

          {service.name === 'Pharmacy' && (
            <select 
              required onChange={(e) => setFormData({...formData, itemName: e.target.value})}
              className="bg-white h-12 px-6 rounded-full outline-none border border-primary/10 text-sm appearance-none"
            >
              <option value="">Select Medicine/Snack</option>
              {pharmacyItems.map(item => <option key={item} value={item}>{item}</option>)}
            </select>
          )}

          {service.name === 'Cloths' && (
            <select 
              required onChange={(e) => setFormData({...formData, itemName: e.target.value})}
              className="bg-white h-12 px-6 rounded-full outline-none border border-primary/10 text-sm appearance-none"
            >
              <option value="">Select Cloth/Accessory</option>
              {clothItems.map(item => <option key={item} value={item}>{item}</option>)}
            </select>
          )}

          {service.name === 'Breed-specific Haircuts' && (
            <>
              <input 
                type="text" placeholder="Pet Breed (e.g. Golden Retriever)" required
                onChange={(e) => setFormData({...formData, breed: e.target.value})}
                className="bg-white h-12 px-6 rounded-full outline-none border border-primary/10 text-sm"
              />
              <select 
                required onChange={(e) => setFormData({...formData, style: e.target.value})}
                className="bg-white h-12 px-6 rounded-full outline-none border border-primary/10 text-sm appearance-none"
              >
                <option value="">Select Style & Check Charges</option>
                {haircutStyles.map(s => <option key={s.name} value={s.name}>{s.name} - ${s.price}</option>)}
              </select>
            </>
          )}

          <button type="submit" disabled={status.type === 'loading'} className="btn btn-orange w-full h-12 rounded-full font-bold mt-2">
            {status.type === 'loading' ? 'Processing...' : (service.name === 'Breed-specific Haircuts' ? 'Book Now' : 'Order Now (COD)')}
          </button>

          {status.message && (
            <p className={`text-center text-sm font-medium ${status.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
              {status.message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default ServiceModal;
