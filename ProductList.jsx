
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/CartSlice';

const plants = [
  {
    id: 1,
    name: 'Snake Plant',
    category: 'Air Purifying',
    price: 25,
    image: 'https://images.unsplash.com/photo-1593482892290-f54927ae2c3d'
  },
  {
    id: 2,
    name: 'Peace Lily',
    category: 'Air Purifying',
    price: 30,
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee'
  },
  {
    id: 3,
    name: 'Spider Plant',
    category: 'Air Purifying',
    price: 20,
    image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333'
  },
  {
    id: 4,
    name: 'Areca Palm',
    category: 'Air Purifying',
    price: 35,
    image: 'https://images.unsplash.com/photo-1597055181300-cf5a5e1a5c5b'
  },
  {
    id: 5,
    name: 'Boston Fern',
    category: 'Air Purifying',
    price: 28,
    image: 'https://images.unsplash.com/photo-1597055181449-7c6b3e1b5b8d'
  },
  {
    id: 6,
    name: 'Rubber Plant',
    category: 'Air Purifying',
    price: 32,
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09'
  },
  {
    id: 7,
    name: 'Monstera',
    category: 'Decorative',
    price: 40,
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b'
  },
  {
    id: 8,
    name: 'Calathea',
    category: 'Decorative',
    price: 35,
    image: 'https://images.unsplash.com/photo-1597055181300-cf5a5e1a5c5b'
  },
  {
    id: 9,
    name: 'Croton',
    category: 'Decorative',
    price: 22,
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6'
  },
  {
    id: 10,
    name: 'Fiddle Leaf Fig',
    category: 'Decorative',
    price: 45,
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09'
  },
  {
    id: 11,
    name: 'ZZ Plant',
    category: 'Decorative',
    price: 29,
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee'
  },
  {
    id: 12,
    name: 'Pothos',
    category: 'Decorative',
    price: 18,
    image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333'
  },
  {
    id: 13,
    name: 'Aloe Vera',
    category: 'Succulents',
    price: 15,
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6'
  },
  {
    id: 14,
    name: 'Jade Plant',
    category: 'Succulents',
    price: 20,
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09'
  },
  {
    id: 15,
    name: 'Echeveria',
    category: 'Succulents',
    price: 12,
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6'
  },
  {
    id: 16,
    name: 'Haworthia',
    category: 'Succulents',
    price: 14,
    image: 'https://images.unsplash.com/photo-1593482892290-f54927ae2c3d'
  },
  {
    id: 17,
    name: 'String of Pearls',
    category: 'Succulents',
    price: 19,
    image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333'
  },
  {
    id: 18,
    name: 'Burro Tail',
    category: 'Succulents',
    price: 16,
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee'
  }
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const categories = [...new Set(plants.map(plant => plant.category))];

  return (
    <div className="product-page">
      <h1>Paradise Nursery Plants</h1>

      {categories.map(category => (
        <section key={category}>
          <h2>{category}</h2>

          <div className="plant-grid">
            {plants
              .filter(plant => plant.category === category)
              .map(plant => {
                const added = cartItems.some(
                  item => item.id === plant.id
                );

                return (
                  <div className="plant-card" key={plant.id}>
                    <img src={plant.image} alt={plant.name} />
                    <h3>{plant.name}</h3>
                    <p>${plant.price}</p>

                    <button
                      disabled={added}
                      onClick={() => dispatch(addToCart(plant))}
                    >
                      {added ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;