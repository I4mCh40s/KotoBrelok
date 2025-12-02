import React, { useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Review } from '../types';

const reviews: Review[] = [
  {
    id: 1,
    name: "Анна С.",
    text: "Заказывала брелок с моим рыжим котиком. Сходство просто поразительное! Каждая полосочка на своем месте. Теперь он всегда со мной на ключах.",
    rating: 5
  },
  {
    id: 2,
    name: "Дмитрий К.",
    text: "Подарил девушке мини-копию её сфинкса. Эмоций было море! Очень качественная работа, роспись детальная. Спасибо за такой душевный подход.",
    rating: 5
  },
  {
    id: 3,
    name: "Мария В.",
    text: "Это не просто брелок, а настоящее произведение искусства. Очень милая упаковка, приятно держать в руках. Обязательно закажу еще для родителей!",
    rating: 5
  },
  {
    id: 4,
    name: "Елена П.",
    text: "Очень переживала, что не получится передать взгляд, но вы волшебники! Мой пушистик получился как живой. Рекомендую всем котородителям.",
    rating: 5
  },
  {
    id: 5,
    name: "Ольга М.",
    text: "Заказывала сразу двух котов. Сделали всё в срок, присылали фото процесса. Результат превзошел ожидания. Очень мило!",
    rating: 5
  }
];

const Testimonials: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 350; // Approximate card width + gap
      const currentScroll = scrollContainerRef.current.scrollLeft;
      const targetScroll = direction === 'left' 
        ? currentScroll - scrollAmount 
        : currentScroll + scrollAmount;
      
      scrollContainerRef.current.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-20 bg-brand-cream relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-10 right-0 w-64 h-64 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
      <div className="absolute bottom-10 left-0 w-64 h-64 bg-brand-soft/30 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-brown mb-4">Отзывы</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Что говорят счастливые обладатели наших котиков
          </p>
        </div>

        <div className="relative group">
          {/* Navigation Buttons */}
          <button 
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 z-10 bg-white text-brand-brown p-3 rounded-full shadow-lg hover:bg-brand-accent hover:text-white transition-all disabled:opacity-50 hidden md:block"
            aria-label="Previous review"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button 
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 z-10 bg-white text-brand-brown p-3 rounded-full shadow-lg hover:bg-brand-accent hover:text-white transition-all disabled:opacity-50 hidden md:block"
            aria-label="Next review"
          >
            <ChevronRight size={24} />
          </button>

          {/* Slider Container */}
          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-6 pb-8 hide-scrollbar snap-x snap-mandatory px-4 md:px-0"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {reviews.map((review) => (
              <div 
                key={review.id} 
                className="flex-none w-[85%] md:w-[45%] lg:w-[30%] snap-center"
              >
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-orange-50 h-full flex flex-col relative transition-transform hover:-translate-y-1 duration-300">
                  <div className="absolute top-6 right-8 text-orange-100">
                    <Quote size={40} className="transform rotate-180" />
                  </div>
                  
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={16} 
                        className={`${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>

                  <p className="text-gray-600 mb-6 flex-grow italic relative z-10">
                    "{review.text}"
                  </p>

                  <div className="flex items-center mt-auto border-t border-orange-50 pt-4">
                    <div className="w-10 h-10 rounded-full bg-brand-soft flex items-center justify-center text-brand-brown font-bold text-lg mr-3">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-brown text-sm">{review.name}</h4>
                      <span className="text-xs text-green-600 flex items-center">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                        Покупка подтверждена
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;