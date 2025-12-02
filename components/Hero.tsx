import React from 'react';
import { ArrowRight, Star, Heart } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-12 pb-24 lg:pt-32 lg:pb-40 bg-brand-cream">
       {/* Decorative Background Elements */}
       <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
       <div className="absolute top-20 right-10 w-72 h-72 bg-brand-soft/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
       <div className="absolute -bottom-32 left-1/3 w-72 h-72 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Content - Spanning 5 cols */}
          <div className="lg:col-span-5 text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-orange-100 shadow-sm text-brand-accent font-bold text-sm mb-8 animate-bounce-slow">
              <Star size={16} fill="currentColor" />
              <span>Ручная работа с любовью</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-brown leading-[1.1] mb-6 tracking-tight">
              Мини-копия <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-orange-500">
                твоего котика
              </span>
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Создаем уникальные стилизованные брелоки с вашими питомцами по готовым моделям.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#contact" className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-2xl text-white bg-brand-accent hover:bg-orange-600 shadow-lg hover:shadow-orange-200/50 transition-all transform hover:-translate-y-1">
                Заказать брелок
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a href="#gallery" className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-2xl text-brand-brown bg-white border-2 border-orange-100 hover:border-brand-accent hover:text-brand-accent transition-all">
                Примеры работ
              </a>
            </div>

            <div className="mt-10 flex items-center justify-center lg:justify-start gap-4 text-sm text-gray-500">
                <div className="flex -space-x-3">
                    <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden"><img src="https://i.pravatar.cc/100?img=1" alt="User" /></div>
                    <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden"><img src="https://i.pravatar.cc/100?img=5" alt="User" /></div>
                    <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden"><img src="https://i.pravatar.cc/100?img=9" alt="User" /></div>
                </div>
                <p>Уже <span className="font-bold text-brand-brown">300+</span> счастливых хозяев</p>
            </div>
          </div>

          {/* Creative Composition - Spanning 7 cols */}
          <div className="lg:col-span-7 relative z-10 mt-10 lg:mt-0">
             <div className="relative w-full aspect-[4/3] md:aspect-[16/9] lg:aspect-square flex items-center justify-center">
                
                {/* Main Central Image */}
                <div className="absolute w-[60%] lg:w-[55%] shadow-2xl rounded-[2.5rem] border-8 border-white overflow-hidden transform rotate-[-3deg] hover:rotate-0 transition-all duration-700 z-20 group cursor-pointer">
                    <img src="./images/7.jpg" alt="Main Cat Keychain" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute bottom-5 left-5 right-5 bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-lg flex items-center gap-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
                        <p className="text-sm font-bold text-brand-brown">100% Сходство</p>
                    </div>
                </div>

                {/* Floating Top Right (Real vs Toy) */}
                <div className="absolute top-4 right-4 lg:right-8 w-[40%] shadow-xl rounded-[2rem] border-4 border-white overflow-hidden transform translate-y-12 rotate-[6deg] hover:rotate-[3deg] transition-all duration-500 z-10 animate-float-slow">
                    <img src="./images/1.jpg" alt="Real vs Toy" className="w-full h-full object-cover" />
                </div>

                {/* Floating Bottom Left (Process) */}
                {/* <div className="absolute bottom-12 left-2 lg:left-8 w-[38%] shadow-xl rounded-[2rem] border-4 border-white overflow-hidden transform -translate-y-8 rotate-[-6deg] hover:rotate-[-3deg] transition-all duration-500 z-30 animate-float-reverse">
                    <img src="https://picsum.photos/seed/catPainting/600/600" alt="Painting Process" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
                        <p className="text-white text-xs md:text-sm font-bold">Ручная роспись 🎨</p>
                    </div>
                </div> */}

                {/* Decorative Sticker */}
                <div className="absolute top-[20%] left-[12%] bg-white p-3 rounded-full shadow-lg z-40 animate-bounce-slow text-brand-accent">
                    <Heart className="fill-current" size={28} />
                </div>

             </div>
          </div>

        </div>
      </div>
      
      {/* Custom Styles for Animations */}
      <style>{`
        @keyframes float-slow {
            0%, 100% { transform: translateY(12px) rotate(6deg); }
            50% { transform: translateY(0px) rotate(6deg); }
        }
        @keyframes float-reverse {
            0%, 100% { transform: translateY(-8px) rotate(-6deg); }
            50% { transform: translateY(-20px) rotate(-6deg); }
        }
        .animate-float-slow {
            animation: float-slow 6s ease-in-out infinite;
        }
        .animate-float-reverse {
            animation: float-reverse 7s ease-in-out infinite;
        }
        .animate-bounce-slow {
            animation: bounce 3s infinite;
        }
        .animate-blob {
            animation: blob 7s infinite;
        }
        @keyframes blob {
            0% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
            100% { transform: translate(0px, 0px) scale(1); }
        }
        .animation-delay-2000 {
            animation-delay: 2s;
        }
        .animation-delay-4000 {
            animation-delay: 4s;
        }
      `}</style>
    </section>
  );
};

export default Hero;