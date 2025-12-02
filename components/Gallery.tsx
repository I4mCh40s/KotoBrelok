import React from 'react';
import { GalleryItem } from '../types';

const galleryItems: GalleryItem[] = [
  { id: 1, src: "./images/1.jpg", caption: "Сиамский красавец" },
  { id: 2, src: "./images/2.jpg", caption: "Пушистый рыжик" },
  { id: 3, src: "./images/3.jpg", caption: "Британская леди" },
  { id: 4, src: "./images/4.jpg", caption: "Сфинкс и его глаза" },
  { id: 5, src: "./images/5.jpg", caption: "Полосатый друг" },
  { id: 6, src: "./images/6.jpg", caption: "Трехцветное счастье" },
];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-brown mb-4">Наши работы</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Посмотрите на этих малышей! Каждый из них уже нашел свой дом и радует хозяина.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <div key={item.id} className="group relative overflow-hidden rounded-2xl shadow-lg aspect-square cursor-pointer">
              <img 
                src={item.src} 
                alt={item.caption} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-bold text-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {item.caption}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;