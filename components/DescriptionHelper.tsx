import React, { useState } from 'react';
import { Sparkles, Copy, Check } from 'lucide-react';
import { polishPetDescription } from '../services/geminiService';

const DescriptionHelper: React.FC = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const result = await polishPetDescription(input);
    setOutput(result);
    setLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-16 bg-brand-soft/20 rounded-3xl mx-4 sm:mx-8 mb-20 border border-brand-accent/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-white rounded-full shadow-sm mb-4">
            <Sparkles className="text-brand-accent mr-2" size={24} />
            <span className="font-bold text-brand-brown">AI Помощник</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-brand-brown mb-3">
            Сложно описать окрас котика?
          </h3>
          <p className="text-gray-600">
            Напишите своими словами, как выглядит ваш питомец, а наш умный помощник составит 
            идеальное техническое задание для художника.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Input */}
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Ваше описание (черновик):
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Например: У него белые лапки как носочки, на лбу буква М, рыжий хвост пушистый, глаза зеленые..."
              className="w-full h-40 p-4 rounded-xl border border-gray-200 focus:border-brand-accent focus:ring-2 focus:ring-orange-200 outline-none resize-none text-gray-700 mb-4"
            />
            <button
              onClick={handleGenerate}
              disabled={loading || !input.trim()}
              className={`w-full py-3 px-4 rounded-xl font-bold text-white transition-all flex items-center justify-center
                ${loading || !input.trim() 
                  ? 'bg-gray-300 cursor-not-allowed' 
                  : 'bg-brand-accent hover:bg-orange-600 shadow-md hover:shadow-lg'}`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Думаем...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2" size={18} />
                  Улучшить описание
                </>
              )}
            </button>
          </div>

          {/* Output */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border-2 border-dashed border-orange-100 relative">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Готовое описание для заказа:
            </label>
            <div className="w-full h-40 overflow-y-auto p-4 bg-orange-50/50 rounded-xl text-gray-800 text-sm whitespace-pre-wrap">
              {output || (
                <span className="text-gray-400 italic">
                  Здесь появится красивое описание...
                </span>
              )}
            </div>
            
            {output && (
              <button
                onClick={copyToClipboard}
                className="mt-4 w-full py-3 px-4 rounded-xl font-bold text-brand-brown bg-orange-100 hover:bg-orange-200 transition-colors flex items-center justify-center"
              >
                {copied ? (
                  <>
                    <Check className="mr-2" size={18} />
                    Скопировано!
                  </>
                ) : (
                  <>
                    <Copy className="mr-2" size={18} />
                    Копировать текст
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DescriptionHelper;