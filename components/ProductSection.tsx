
import React from 'react';
import ProductCard from './ProductCard';
import { Product } from '../types';

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'LIQUID CHROME ZIP-UP',
    price: 180,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&h=1000&auto=format&fit=crop',
    description: 'Heavyweight silver-coated cotton with industrial hardware.',
    category: 'Outerwear'
  },
  {
    id: '2',
    name: 'STEEL ARCHIVE HOODIE',
    price: 145,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&h=1000&auto=format&fit=crop',
    description: 'Brushed metal finish on double-layered tech fleece.',
    category: 'Outerwear'
  },
  {
    id: '3',
    name: 'MERCURY TECH CARGO',
    price: 210,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&h=1000&auto=format&fit=crop',
    description: 'Water-repellent liquid metal textile with modular pockets.',
    category: 'Bottoms'
  },
  {
    id: '4',
    name: 'ZINC FREQUENCY TEE',
    price: 75,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&h=1000&auto=format&fit=crop',
    description: 'Oversized structured tee with reflective chrome branding.',
    category: 'Tops'
  }
];

const ProductSection: React.FC = () => {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
        <div>
          <h3 className="text-4xl font-heading font-black mb-4 chrome-text tracking-tighter">METAL ARCHIVE</h3>
          <p className="text-zinc-500 text-[10px] tracking-[0.5em] uppercase font-bold">RELEASE 001 // FORGED IN PARIS</p>
        </div>
        <button className="text-[10px] font-heading tracking-[0.4em] border-b border-zinc-700 pb-2 hover:text-white hover:border-white transition-all uppercase">
          VIEW FULL ARCHIVE
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductSection;
