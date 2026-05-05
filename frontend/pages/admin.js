import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AdminDashboard = () => {
  const [contacts, setContacts] = useState([]);
  const [adoptions, setAdoptions] = useState([]);
  const [orders, setOrders] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [activeTab, setActiveTab] = useState('contacts');
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [contactsRes, adoptionsRes, ordersRes, bookingsRes, subscribersRes] = await Promise.all([
          fetch('http://localhost:3005/contact'),
          fetch('http://localhost:3005/adopt'),
          fetch('http://localhost:3005/orders'),
          fetch('http://localhost:3005/bookings'),
          fetch('http://localhost:3005/newsletter')
        ]);
        
        const contactsData = await contactsRes.json();
        const adoptionsData = await adoptionsRes.json();
        const ordersData = await ordersRes.json();
        const bookingsData = await bookingsRes.json();
        const subscribersData = await subscribersRes.json();
        
        setContacts(contactsData);
        setAdoptions(adoptionsData);
        setOrders(ordersData);
        setBookings(bookingsData);
        setSubscribers(subscribersData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching admin data:', error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const renderModal = () => {
    if (!selectedItem) return null;

    const details = selectedItem.data;
    const type = selectedItem.type;

    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-primary/40 backdrop-blur-sm" onClick={() => setSelectedItem(null)}></div>
        <div className="bg-white rounded-[40px] p-10 max-w-2xl w-full relative z-10 shadow-2xl border border-primary/5 animate-in fade-in zoom-in duration-300">
          <button 
            onClick={() => setSelectedItem(null)}
            className="absolute top-6 right-8 text-primary/40 hover:text-orange text-3xl transition-all"
          >
            ✕
          </button>
          <div className="mb-8">
            <span className="bg-orange/10 text-orange px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest">{type} Details</span>
            <h2 className="text-3xl font-bold text-primary mt-4">Inquiry Information</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 overflow-y-auto max-h-[60vh] pr-4">
            {Object.entries(details).map(([key, value]) => {
              if (key === 'id' || key === 'petId') return null;
              if (key === 'pet' && typeof value === 'object') {
                return (
                  <div key={key} className="col-span-2 bg-cream/20 p-6 rounded-3xl border border-primary/5">
                    <div className="text-orange font-bold uppercase text-xs mb-2">Selected Pet</div>
                    <div className="flex items-center gap-4">
                      <img src={value.imageUrl} alt={value.name} className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm" />
                      <div>
                        <div className="font-bold text-primary">{value.name}</div>
                        <div className="text-sm text-primary/60">{value.breed} • {value.age} years</div>
                      </div>
                    </div>
                  </div>
                );
              }
              
              const formattedKey = key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase());
              const isLongText = typeof value === 'string' && value.length > 50;
              const formattedValue = key === 'createdAt' ? new Date(value).toLocaleString() : value;

              return (
                <div key={key} className={isLongText ? 'col-span-2' : ''}>
                  <div className="text-orange font-bold uppercase text-xs mb-1">{formattedKey}</div>
                  <div className={`text-primary ${isLongText ? 'bg-cream/10 p-4 rounded-2xl border border-primary/5 italic leading-relaxed' : 'text-lg font-medium'}`}>
                    {formattedValue}
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="mt-10 flex justify-end">
            <button 
              onClick={() => setSelectedItem(null)}
              className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-orange transition-all shadow-md"
            >
              Close Details
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className='max-w-[1440px] mx-auto overflow-hidden bg-cream min-h-screen flex flex-col'>
      <Header />
      {renderModal()}
      <main className='flex-1 pt-[150px] lg:pt-[200px]'>
        <section className='container mx-auto py-12'>
          <div className='flex flex-col lg:flex-row items-center justify-between mb-12 gap-6'>
            <h1 className='text-5xl font-bold text-primary'>Admin Dashboard</h1>
            <div className='flex flex-wrap gap-4 justify-center'>
              <button 
                onClick={() => setActiveTab('contacts')}
                className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === 'contacts' ? 'bg-orange text-white' : 'bg-white text-primary border border-primary/10'}`}
              >
                Messages ({contacts.length})
              </button>
              <button 
                onClick={() => setActiveTab('adoptions')}
                className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === 'adoptions' ? 'bg-orange text-white' : 'bg-white text-primary border border-primary/10'}`}
              >
                Adoptions ({adoptions.length})
              </button>
              <button 
                onClick={() => setActiveTab('orders')}
                className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === 'orders' ? 'bg-orange text-white' : 'bg-white text-primary border border-primary/10'}`}
              >
                Orders ({orders.length})
              </button>
              <button 
                onClick={() => setActiveTab('bookings')}
                className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === 'bookings' ? 'bg-orange text-white' : 'bg-white text-primary border border-primary/10'}`}
              >
                Bookings ({bookings.length})
              </button>
              <button 
                onClick={() => setActiveTab('subscribers')}
                className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === 'subscribers' ? 'bg-orange text-white' : 'bg-white text-primary border border-primary/10'}`}
              >
                Subscribers ({subscribers.length})
              </button>
            </div>
          </div>

          {loading ? (
            <div className='text-center py-20 text-xl'>Loading data...</div>
          ) : (
            <div className='bg-white rounded-[40px] p-8 shadow-sm border border-primary/5'>
              {activeTab === 'contacts' && (
                <div className='overflow-x-auto'>
                  <table className='w-full text-left'>
                    <thead>
                      <tr className='border-b border-primary/10'>
                        <th className='pb-4 font-bold text-primary'>Name</th>
                        <th className='pb-4 font-bold text-primary'>Email</th>
                        <th className='pb-4 font-bold text-primary'>Message</th>
                        <th className='pb-4 font-bold text-primary'>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {contacts.map((contact) => (
                        <tr 
                          key={contact.id} 
                          onClick={() => setSelectedItem({ type: 'Message', data: contact })}
                          className='border-b border-primary/5 hover:bg-cream/20 transition-colors cursor-pointer group'
                        >
                          <td className='py-4 text-primary font-medium group-hover:text-orange transition-colors'>{contact.name}</td>
                          <td className='py-4 text-primary/70'>{contact.email}</td>
                          <td className='py-4 text-primary/80 max-w-xs truncate' title={contact.message}>{contact.message}</td>
                          <td className='py-4 text-primary/50 text-sm'>{new Date(contact.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'adoptions' && (
                <div className='overflow-x-auto'>
                  <table className='w-full text-left'>
                    <thead>
                      <tr className='border-b border-primary/10'>
                        <th className='pb-4 font-bold text-primary'>Pet</th>
                        <th className='pb-4 font-bold text-primary'>User</th>
                        <th className='pb-4 font-bold text-primary'>Email</th>
                        <th className='pb-4 font-bold text-primary'>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adoptions.map((adopt) => (
                        <tr 
                          key={adopt.id} 
                          onClick={() => setSelectedItem({ type: 'Adoption', data: adopt })}
                          className='border-b border-primary/5 hover:bg-cream/20 transition-colors cursor-pointer group'
                        >
                          <td className='py-4 text-primary font-medium group-hover:text-orange transition-colors'>{adopt.pet?.name || 'Unknown'}</td>
                          <td className='py-4 text-primary'>{adopt.userName}</td>
                          <td className='py-4 text-primary/70'>{adopt.email}</td>
                          <td className='py-4 text-primary/50 text-sm'>{new Date(adopt.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'orders' && (
                <div className='overflow-x-auto'>
                  <table className='w-full text-left'>
                    <thead>
                      <tr className='border-b border-primary/10'>
                        <th className='pb-4 font-bold text-primary'>Service</th>
                        <th className='pb-4 font-bold text-primary'>Item</th>
                        <th className='pb-4 font-bold text-primary'>User</th>
                        <th className='pb-4 font-bold text-primary'>Email</th>
                        <th className='pb-4 font-bold text-primary'>Payment</th>
                        <th className='pb-4 font-bold text-primary'>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr 
                          key={order.id} 
                          onClick={() => setSelectedItem({ type: 'Order', data: order })}
                          className='border-b border-primary/5 hover:bg-cream/20 transition-colors cursor-pointer group'
                        >
                          <td className='py-4 text-primary font-medium group-hover:text-orange transition-colors'>{order.serviceType}</td>
                          <td className='py-4 text-primary'>{order.itemName}</td>
                          <td className='py-4 text-primary'>{order.userName}</td>
                          <td className='py-4 text-primary/70 text-sm'>{order.email}</td>
                          <td className='py-4 text-primary/70 text-sm'>{order.paymentMethod}</td>
                          <td className='py-4 text-primary/50 text-sm'>{new Date(order.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                      {orders.length === 0 && <tr><td colSpan="6" className="text-center py-10 opacity-40">No orders yet.</td></tr>}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'bookings' && (
                <div className='overflow-x-auto'>
                  <table className='w-full text-left'>
                    <thead>
                      <tr className='border-b border-primary/10'>
                        <th className='pb-4 font-bold text-primary'>Breed</th>
                        <th className='pb-4 font-bold text-primary'>Style</th>
                        <th className='pb-4 font-bold text-primary'>Charge</th>
                        <th className='pb-4 font-bold text-primary'>User</th>
                        <th className='pb-4 font-bold text-primary'>Email</th>
                        <th className='pb-4 font-bold text-primary'>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map((booking) => (
                        <tr 
                          key={booking.id} 
                          onClick={() => setSelectedItem({ type: 'Booking', data: booking })}
                          className='border-b border-primary/5 hover:bg-cream/20 transition-colors cursor-pointer group'
                        >
                          <td className='py-4 text-primary font-medium group-hover:text-orange transition-colors'>{booking.breed}</td>
                          <td className='py-4 text-primary'>{booking.style}</td>
                          <td className='py-4 text-primary font-bold text-orange'>${booking.charge}</td>
                          <td className='py-4 text-primary'>{booking.userName}</td>
                          <td className='py-4 text-primary/70 text-sm'>{booking.email}</td>
                          <td className='py-4 text-primary/50 text-sm'>{new Date(booking.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                      {bookings.length === 0 && <tr><td colSpan="6" className="text-center py-10 opacity-40">No bookings yet.</td></tr>}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'subscribers' && (
                <div className='overflow-x-auto'>
                  <table className='w-full text-left'>
                    <thead>
                      <tr className='border-b border-primary/10'>
                        <th className='pb-4 font-bold text-primary'>Email Address</th>
                        <th className='pb-4 font-bold text-primary'>Subscription Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {subscribers.map((sub) => (
                        <tr key={sub.id} className='border-b border-primary/5 hover:bg-cream/20 transition-colors'>
                          <td className='py-4 text-primary font-medium'>{sub.email}</td>
                          <td className='py-4 text-primary/50 text-sm'>{new Date(sub.createdAt).toLocaleDateString()} at {new Date(sub.createdAt).toLocaleTimeString()}</td>
                        </tr>
                      ))}
                      {subscribers.length === 0 && <tr><td colSpan="2" className="text-center py-10 opacity-40">No subscribers yet.</td></tr>}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AdminDashboard;
