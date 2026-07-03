import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import './Products.css';

const products = [
  { id: 1, name: 'Bala Explosiva', price: 'R$ 5,90', emoji: '🍬', color: 'var(--color-magenta)' },
  { id: 2, name: 'Pirulito Gigante', price: 'R$ 12,50', emoji: '🍭', color: 'var(--color-cyan)' },
  { id: 3, name: 'Marshmallow Nuvem', price: 'R$ 8,90', emoji: '☁️', color: 'var(--color-purple)' },
  { id: 4, name: 'Chiclete Infinito', price: 'R$ 4,50', emoji: '🫧', color: 'var(--color-yellow)' },
  { id: 5, name: 'Chocolate Mágico', price: 'R$ 15,00', emoji: '🍫', color: 'var(--color-magenta)' },
  { id: 6, name: 'Donut Espacial', price: 'R$ 9,90', emoji: '🍩', color: 'var(--color-cyan)' },
];

const Products = () => {
  return (
    <section className="products" id="produtos">
      <div className="container">
        <div className="products-header">
          <h2>Mais Vendidos da Galáxia</h2>
          <p>As guloseimas mais procuradas pelos caçadores de açúcar.</p>
        </div>

        <div className="products-grid">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              className="product-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div 
                className="product-image"
                style={{ backgroundColor: `${product.color}20` }}
              >
                <span className="product-emoji">{product.emoji}</span>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <span className="product-price">{product.price}</span>
              </div>
              <button className="add-to-cart">
                <ShoppingCart size={20} />
                Adicionar
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
