import React from 'react';
import { MessageCircle, Send, Instagram } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Pricing Info */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-brown mb-6">Готовы заказать?</h2>
            <p className="text-lg text-gray-600 mb-8">
              Чтобы получить мини-копию своего котика, напишите нам в Telegram. Пришлите фото и описание, и мы обсудим детали.
            </p>

            <div className="bg-brand-cream p-8 rounded-3xl border border-orange-100 shadow-sm mb-8">
              <h3 className="text-xl font-bold text-brand-brown mb-4">Стоимость</h3>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-orange-200 pb-2">
                  <span className="text-gray-700">Индивидуальный брелок</span>
                  <span className="font-bold text-brand-accent text-xl">1 800 ₽</span>
                </li>
                {/* <li className="flex justify-between items-center border-b border-orange-200 pb-2">
                  <span className="text-gray-700">Фигурка на подставке</span>
                  <span className="font-bold text-brand-accent text-xl">3 500 ₽</span>
                </li> */}
                <li className="flex justify-between items-center">
                  <span className="text-gray-700">Доставка по РФ</span>
                  <span className="font-bold text-brand-accent text-xl">400-700 ₽</span>
                </li>
              </ul>
            </div>
            
            <p className="text-sm text-gray-500 italic">
              * Срок изготовления 5-7 рабочих дней. Предоплата 50%.
            </p>
          </div>

          {/* Contact Action */}
          <div className="flex flex-col justify-center items-center bg-orange-50 rounded-3xl p-10 text-center relative overflow-hidden">
             {/* Decor */}
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-accent/10 rounded-full blur-2xl"></div>
             <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-accent/10 rounded-full blur-2xl"></div>

            <div className="bg-white p-4 rounded-full shadow-md mb-6 relative z-10">
              <MessageCircle size={48} className="text-brand-accent" />
            </div>
            
            <h3 className="text-2xl font-bold text-brand-brown mb-4 relative z-10">Напишите нам</h3>
            <p className="text-gray-600 mb-8 max-w-sm relative z-10">
              Менеджер Елизавета ответит на все вопросы и поможет оформить заказ.
            </p>
            
            <div className="w-full max-w-md flex flex-col sm:flex-row gap-4 relative z-10">
              <a
                href="https://t.me/kotobrelok"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center flex-1 px-6 py-3 bg-[#0088cc] hover:bg-[#0077b5] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <Send className="mr-2" size={18} />
                Telegram
              </a>

              <a
                href="https://www.instagram.com/koto.brelok/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center flex-1 px-6 py-3 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 hover:opacity-95 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <Instagram className="mr-2" size={18} />
                Instagram
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;