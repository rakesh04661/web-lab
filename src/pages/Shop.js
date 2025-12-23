import React from 'react';

const Shop = () => {
  const products = [
    { id: 1, name: 'Linen Shirt', price: '$45', img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500' },
    { id: 2, name: 'Urban Jacket', price: '$90', img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500' },
    { id: 3, name: 'Cotton Chinos', price: '$55', img: 'https://images.unsplash.com/photo-1473966968600-fa804b869620?w=500' },
  ];

  return (
    <div className="shop-page">
      <h2 className="title">Summer Collection</h2>
      <div className="product-grid">
        {products.map(p => (
          <div key={p.id} className="product-card">
            <img src={p.img} alt={p.name} />
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            <button className="btn-add">Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;