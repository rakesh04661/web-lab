import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) alert('Message Sent and Saved to Database!');
    } catch (err) {
      alert('Error connecting to backend server');
    }
  };

  return (
    <div className="contact-page">
      <h2>Contact the Family Business</h2>
      <form onSubmit={handleSubmit} className="contact-form">
        <input type="text" placeholder="Name" required onChange={e => setFormData({...formData, name: e.target.value})} />
        <input type="email" placeholder="Email" required onChange={e => setFormData({...formData, email: e.target.value})} />
        <textarea placeholder="Message" required onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
        <button type="submit" className="btn-primary">Submit Query</button>
      </form>
    </div>
  );
};

export default Contact;