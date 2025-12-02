import React from 'react';
import { Palette, Heart, ShieldCheck, Camera } from 'lucide-react';
import { Feature } from '../types';

const features: Feature[] = [
  {
    id: 1,
    title: "Ручная роспись",
    description: "Никакой машинной покраски. Каждое пятнышко и полоска рисуются кистью с огромным вниманием к деталям.",
    icon: <Palette size={32} className="text-brand-accent" />,
  },
  {
    id: 2,
    title: "Копия вашего любимца",
    description: "Мы внимательно изучаем фото вашего котика и бережно передаём его окрас и ключевые черты в очаровательном, стильном образе",
    icon: <Camera size={32} className="text-brand-accent" />,
  },
  {
    id: 3,
    title: "Безопасные материалы",
    description: "Используем качественный pla пластик и стойкие акриловые краски, покрытые защитным лаком.",
    icon: <ShieldCheck size={32} className="text-brand-accent" />,
  },
  {
    id: 4,
    title: "Сделано с душой",
    description: "В каждую фигурку мы вкладываем частичку любви к животным. Это больше, чем просто брелок.",
    icon: <Heart size={32} className="text-brand-accent" />,
  }
];

const Features: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white rounded-3xl mx-4 sm:mx-8 shadow-sm my-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-brown mb-4">Почему выбирают нас?</h2>
          <div className="w-24 h-1 bg-brand-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.id} className="p-6 rounded-2xl bg-orange-50 hover:bg-orange-100 transition-colors duration-300 text-center group">
              <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-brand-brown mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;