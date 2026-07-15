import React, { useState, useRef } from 'react';
import { Language, SupportMessage, Product } from '../types';
import { initialProducts } from '../data/markets';
import { Bot, User, Send, Sparkles, Image, Video, HelpCircle, ChevronRight, X, PhoneCall, Volume2 } from 'lucide-react';

interface AiAssistantProps {
  language: Language;
  onClose?: () => void;
  onSelectProduct: (product: Product) => void;
  walletBalance: number;
}

export default function AiAssistant({
  language,
  onClose,
  onSelectProduct,
  walletBalance,
}: AiAssistantProps) {
  const [activeTab, setActiveTab] = useState<'support' | 'photo' | 'video' | 'tutorial'>('support');
  const [messages, setMessages] = useState<SupportMessage[]>([
    {
      id: 'init',
      sender: 'ai',
      text: language === 'ru'
        ? 'Привет! Я умный AI-ассистент Bazzone Market. Чем могу помочь? Спросите меня о рынках Бишкека, доставке или о том, как пополнить кошелек MBank!'
        : language === 'kg'
        ? 'Салам! Мен Bazzone Market акылдуу AI жардамчысымын. Кантип жардам бере алам? Бишкектин базарлары, жеткирүү же МБанк капчыгын толтуруу жөнүндө сураңыз!'
        : 'Hello! I am the smart Bazzone Market AI Assistant. How can I assist you today? Ask me about Bishkek markets, delivery, or how to top-up your MBank wallet!',
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Photo Search State
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoResult, setPhotoResult] = useState<any>(null);
  const [photoSearching, setPhotoSearching] = useState(false);

  // Video Search State
  const [videoFile, setVideoFile] = useState<string | null>(null);
  const [videoResult, setVideoResult] = useState<string | null>(null);
  const [videoSearching, setVideoSearching] = useState(false);

  // Onboarding Tutorial State
  const [tutorialStep, setTutorialStep] = useState(0);

  // Voice calling state ("звонок добавь онлайн")
  const [callActive, setCallActive] = useState(false);
  const [callTimer, setCallTimer] = useState(0);
  const callIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const tutorialSteps = [
    {
      titleEn: '🥬 Welcome to Bazzone',
      titleRu: '🥬 Добро пожаловать на Bazzone',
      titleKg: '🥬 Bazzone маркетке кош келиңиз',
      textEn: 'We deliver fresh organic fruits, vegetables, and food straight to your doorstep in Bishkek in partnership with Yandex & Glovo.',
      textRu: 'Мы доставляем свежие экологически чистые овощи, фрукты и продукты прямо к вашему порогу в Бишкеке в партнерстве с Яндекс и Glovo.',
      textKg: 'Биз жаңы, таза жашылча-жемиштерди жана азыктарды Бишкекте Яндекс жана Glovo менен биргеликте босогоңузга чейин жеткиребиз.',
    },
    {
      titleEn: '📢 Bazzone Classified Ads',
      titleRu: '📢 Объявления Bazzone',
      titleKg: '📢 Bazzone жарнамалары',
      textEn: 'Advertise and sell your own backyard vegetables, fruits, or dairy products for free. It’s incredibly easy and user-friendly!',
      textRu: 'Размещайте объявления и продавайте овощи, фрукты или молочные продукты со своего огорода абсолютно бесплатно. Это невероятно просто!',
      textKg: 'Өзүңүздүн корооңуздагы жашылчаларды, жемиштерди же сүт азыктарын толугу менен акысыз жарнамалап сатыңыз. Бул абдан оңой!',
    },
    {
      titleEn: '💳 Digital Wallet & MBank',
      titleRu: '💳 Кошелек и Оплата через МБанк',
      titleKg: '💳 Капчык жана МБанк төлөмү',
      textEn: 'Top up your virtual wallet or pay instantly using MBank online card integration. Quick, commission-free checkout.',
      textRu: 'Пополняйте виртуальный кошелек или оплачивайте заказы мгновенно через интеграцию онлайн-карты МБанк без комиссий.',
      textKg: 'Виртуалдык капчыгыңызды толтуруңуз же МБанк онлайн картасын интеграциялоо аркылуу заказды комиссиясыз дароо төлөңүз.',
    },
    {
      titleEn: '🎥 Live Broadcasts & Reels',
      titleRu: '🎥 Прямые Эфиры и Reels',
      titleKg: '🎥 Түз Эфирлер жана Reels',
      textEn: 'Watch active live broadcasts from Dordoy or Osh Bazaar, browse product video stories, and see how many people are watching.',
      textRu: 'Смотрите прямые трансляции с Дордоя или Ошского Базара, изучайте рекламные Reels и контролируйте счетчики зрителей.',
      textKg: 'Дордой же Ош базарынан түз эфирлерди көрүңүз, жарнамалык Reels видеолорду байкаңыз жана канча киши көрүп жатканын байкаңыз.',
    },
  ];

  // Helper mock images for quick Photo search triggers
  const sampleSearchFoods = [
    {
      name: 'Узгенский помидор',
      img: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=300',
      id: 'p1',
    },
    {
      name: 'Иссык-Кульское яблоко',
      img: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&q=80&w=300',
      id: 'p3',
    },
    {
      name: 'Фермерский сыр/каймак',
      img: 'https://images.unsplash.com/photo-1528750951167-53d473b03b99?auto=format&fit=crop&q=80&w=300',
      id: 'p5',
    },
  ];

  const handleSendChat = async () => {
    if (!inputText.trim()) return;

    const userMsg: SupportMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text: inputText,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsAiLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          language,
        }),
      });
      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: 'ai',
          text: data.text,
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handlePhotoSearch = async (base64Image: string) => {
    setPhotoPreview(base64Image);
    setPhotoSearching(true);
    setPhotoResult(null);

    try {
      const response = await fetch('/api/ai/photo-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: base64Image, language }),
      });
      const data = await response.json();
      setPhotoResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setPhotoSearching(false);
    }
  };

  const handleVideoSearch = async () => {
    setVideoSearching(true);
    setVideoResult(null);

    try {
      const response = await fetch('/api/ai/video-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language }),
      });
      const data = await response.json();
      setVideoResult(data.analysis);
    } catch (err) {
      console.error(err);
    } finally {
      setVideoSearching(false);
    }
  };

  // Simulated Voice Call ("звонок добавь онлайн")
  const startCall = () => {
    setCallActive(true);
    setCallTimer(0);
    callIntervalRef.current = setInterval(() => {
      setCallTimer((prev) => prev + 1);
    }, 1000);
  };

  const stopCall = () => {
    if (callIntervalRef.current) {
      clearInterval(callIntervalRef.current);
    }
    setCallActive(false);
    setCallTimer(0);
  };

  const formatDuration = (sec: number) => {
    const minutes = Math.floor(sec / 60);
    const seconds = sec % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-emerald-100 overflow-hidden flex flex-col h-[520px] max-w-md w-full mx-auto">
      {/* Header */}
      <div className="bg-emerald-600 text-white p-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-500 p-1.5 rounded-xl">
            <Bot className="w-5 h-5 text-white animate-bounce" />
          </div>
          <div>
            <h4 className="font-bold text-sm tracking-wide">Bazzone AI Spark</h4>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-emerald-300 rounded-full animate-ping" />
              <span className="text-[10px] text-emerald-100">
                {language === 'ru' ? 'Искусственный Интеллект' : language === 'kg' ? 'Жасалма Интеллект' : 'Artificial Intelligence'}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={startCall}
            className="p-1.5 hover:bg-emerald-500 rounded-lg text-white transition-colors"
            title={language === 'ru' ? 'Онлайн голосовой звонок' : 'Online Voice Call'}
          >
            <PhoneCall className="w-4 h-4" />
          </button>
          {onClose && (
            <button onClick={onClose} className="p-1 text-emerald-100 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Voice Call Overlay */}
      {callActive && (
        <div className="bg-emerald-950 text-white p-4 flex items-center justify-between animate-pulse">
          <div className="flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-emerald-400" />
            <div>
              <p className="text-xs font-bold text-emerald-300 uppercase tracking-widest">
                {language === 'ru' ? 'Разговор в эфире' : language === 'kg' ? 'Эфирдеги чалуу' : 'On-air call'}
              </p>
              <p className="text-[10px] text-gray-400">
                {language === 'ru' ? 'Связь с агрономом Bazzone' : 'Connected to Bazzone Agronomist'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm">{formatDuration(callTimer)}</span>
            <button
              onClick={stopCall}
              className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-xs font-bold transition-all"
            >
              {language === 'ru' ? 'Сброс' : 'End'}
            </button>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b border-gray-100 bg-gray-50/50 p-1 text-xs">
        <button
          onClick={() => setActiveTab('support')}
          className={`flex-1 py-2 text-center font-medium rounded-lg transition-colors ${
            activeTab === 'support' ? 'bg-white text-emerald-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {language === 'ru' ? 'AI Чат' : language === 'kg' ? 'AI Колдоо' : 'AI Support'}
        </button>
        <button
          onClick={() => setActiveTab('photo')}
          className={`flex-1 py-2 text-center font-medium rounded-lg transition-colors ${
            activeTab === 'photo' ? 'bg-white text-emerald-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {language === 'ru' ? 'Поиск по фото' : language === 'kg' ? 'Сүрөт Издөө' : 'Photo Search'}
        </button>
        <button
          onClick={() => setActiveTab('video')}
          className={`flex-1 py-2 text-center font-medium rounded-lg transition-colors ${
            activeTab === 'video' ? 'bg-white text-emerald-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {language === 'ru' ? 'Поиск по видео' : language === 'kg' ? 'Видео Издөө' : 'Video Search'}
        </button>
        <button
          onClick={() => setActiveTab('tutorial')}
          className={`flex-1 py-2 text-center font-medium rounded-lg transition-colors ${
            activeTab === 'tutorial' ? 'bg-white text-emerald-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {language === 'ru' ? 'Инструкция' : language === 'kg' ? 'Колдонмо' : 'Guide'}
        </button>
      </div>

      {/* Content Areas */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50/30">
        
        {/* Support Chat */}
        {activeTab === 'support' && (
          <div className="flex flex-col h-full justify-between">
            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
              {messages.map((m) => (
                <div key={m.id} className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {m.sender !== 'user' && (
                    <div className="bg-emerald-100 p-1 rounded-full h-7 w-7 flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4 text-emerald-700" />
                    </div>
                  )}
                  <div className={`p-3 rounded-2xl text-xs max-w-[80%] leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-emerald-600 text-white rounded-tr-none'
                      : 'bg-white text-gray-700 border border-gray-100 rounded-tl-none shadow-sm'
                  }`}>
                    <p>{m.text}</p>
                    <span className="block text-[8px] opacity-60 text-right mt-1">{m.timestamp}</span>
                  </div>
                </div>
              ))}
              {isAiLoading && (
                <div className="flex gap-2.5 justify-start items-center">
                  <div className="bg-emerald-100 p-1 rounded-full h-7 w-7 flex items-center justify-center animate-spin">
                    <Sparkles className="w-4 h-4 text-emerald-700" />
                  </div>
                  <span className="text-[10px] text-gray-400 font-medium">
                    {language === 'ru' ? 'Bazzone AI думает...' : language === 'kg' ? 'AI ойлонуп жатат...' : 'Bazzone AI is typing...'}
                  </span>
                </div>
              )}
            </div>

            {/* Input area */}
            <div className="mt-2 pt-2 border-t border-gray-100 flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                placeholder={language === 'ru' ? 'Напишите суроо/вопрос...' : language === 'kg' ? 'Суроо жазыңыз...' : 'Ask AI support...'}
                className="flex-1 bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-emerald-500"
              />
              <button
                onClick={handleSendChat}
                className="bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 rounded-xl transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* AI Photo Search */}
        {activeTab === 'photo' && (
          <div className="space-y-4">
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-xs text-emerald-800">
              <Sparkles className="w-4 h-4 text-emerald-600 inline-block mr-1.5 -mt-0.5" />
              <strong>{language === 'ru' ? 'AI Поиск по фотографии:' : language === 'kg' ? 'AI Сүрөт менен издөө:' : 'AI Photo Recognition:'}</strong>
              <p className="mt-1 text-gray-600">
                {language === 'ru' ? 'Загрузите фото продукта. ИИ определит качество, зрелость и подберет свежий товар у продавцов.' : 'Upload any veggie/fruit image. Bazzone AI determines quality, freshness score and suggests listing.'}
              </p>
            </div>

            {/* Food presets for visual immediate testing inside the web playground */}
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                {language === 'ru' ? 'Выберите образец для мгновенного теста' : 'Select standard sample to test instantly'}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {sampleSearchFoods.map((sample) => (
                  <button
                    key={sample.id}
                    onClick={() => handlePhotoSearch(sample.img)}
                    className="bg-white border border-gray-100 rounded-lg p-1 text-center hover:border-emerald-500 transition-all focus:outline-none"
                  >
                    <img src={sample.img} alt={sample.name} className="w-full h-12 object-cover rounded" referrerPolicy="no-referrer" />
                    <span className="text-[9px] font-medium text-gray-600 block mt-1 truncate">{sample.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom file mock selector */}
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center bg-white hover:border-emerald-500 transition-colors">
              <Image className="w-8 h-8 text-gray-300 mx-auto mb-2" />
              <button
                onClick={() => handlePhotoSearch(sampleSearchFoods[0].img)}
                className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-semibold px-4 py-1.5 rounded-lg transition-colors"
              >
                {language === 'ru' ? 'Выбрать фото с телефона' : 'Select Photo from Storage'}
              </button>
            </div>

            {/* Searching indicator */}
            {photoSearching && (
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-center">
                <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                <p className="text-xs text-gray-500 font-medium animate-pulse">
                  {language === 'ru' ? 'Bazzone AI сканирует плод...' : 'Bazzone AI is scanning the crop...'}
                </p>
              </div>
            )}

            {/* Result display */}
            {photoResult && (
              <div className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm animate-fadeIn space-y-2.5">
                <div className="flex items-center justify-between">
                  <h5 className="font-bold text-xs text-gray-800">{photoResult.identifiedName}</h5>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                    {photoResult.freshness}% {language === 'ru' ? 'свежесть' : 'fresh'}
                  </span>
                </div>
                
                <p className="text-xs text-gray-600 italic">
                  "{photoResult.qualityComment}"
                </p>

                {photoResult.matchedProductId && (
                  <div className="bg-gray-50 p-2.5 rounded border border-gray-100 flex items-center justify-between">
                    <div>
                      <p className="text-[9px] text-gray-400">
                        {language === 'ru' ? 'Найден подходящий товар:' : 'Best matching market deal:'}
                      </p>
                      <p className="text-xs font-bold text-gray-700">
                        {initialProducts.find(p => p.id === photoResult.matchedProductId)?.nameRu || 'Товар'}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        const product = initialProducts.find(p => p.id === photoResult.matchedProductId);
                        if (product) onSelectProduct(product);
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold px-2.5 py-1 rounded transition-colors"
                    >
                      {language === 'ru' ? 'Показать' : 'View'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* AI Video Search */}
        {activeTab === 'video' && (
          <div className="space-y-4">
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-xs text-emerald-800">
              <Sparkles className="w-4 h-4 text-emerald-600 inline-block mr-1.5 -mt-0.5" />
              <strong>{language === 'ru' ? 'AI Поиск по видео (Рилсы / Эфиры):' : 'AI Video Quality Evaluation:'}</strong>
              <p className="mt-1 text-gray-600">
                {language === 'ru' ? 'ИИ оценивает динамику, свежесть овощей из прямых трансляций продавцов и рилсов.' : 'Analyze crop quality directly from active streams and product reels.'}
              </p>
            </div>

            <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center bg-white">
              <Video className="w-8 h-8 text-gray-300 mx-auto mb-2 animate-pulse" />
              <button
                onClick={handleVideoSearch}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-5 py-2 rounded-lg transition-all shadow-sm"
              >
                {language === 'ru' ? 'Сканировать видео эфира' : 'Analyze Current Broadcast Video'}
              </button>
            </div>

            {videoSearching && (
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-center">
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-emerald-500 animate-progressBar" style={{ width: '80%' }} />
                </div>
                <p className="text-xs text-gray-500">
                  {language === 'ru' ? 'Считывание кадров видео...' : 'Reading video streams...'}
                </p>
              </div>
            )}

            {videoResult && (
              <div className="bg-emerald-950 text-white p-3.5 rounded-xl border border-emerald-800 text-xs font-mono shadow-md">
                <div className="flex items-center gap-1.5 text-emerald-400 mb-2">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
                  <span className="text-[10px] uppercase font-bold tracking-widest">AI Video Report</span>
                </div>
                <p className="text-gray-300 leading-relaxed italic">{videoResult}</p>
              </div>
            )}
          </div>
        )}

        {/* AI Onboarding Tutorial */}
        {activeTab === 'tutorial' && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                <h5 className="font-bold text-xs text-emerald-700 flex items-center gap-1">
                  <HelpCircle className="w-4 h-4 text-emerald-500" />
                  {language === 'ru' ? 'Инструкция по Bazzone' : 'Bazzone Interactive Guide'}
                </h5>
                <span className="text-[10px] text-gray-400 font-mono">
                  {tutorialStep + 1} / {tutorialSteps.length}
                </span>
              </div>

              <div className="space-y-2">
                <h6 className="font-bold text-sm text-gray-800">
                  {language === 'ru' ? tutorialSteps[tutorialStep].titleRu : language === 'kg' ? tutorialSteps[tutorialStep].titleKg : tutorialSteps[tutorialStep].titleEn}
                </h6>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {language === 'ru' ? tutorialSteps[tutorialStep].textRu : language === 'kg' ? tutorialSteps[tutorialStep].textKg : tutorialSteps[tutorialStep].textEn}
                </p>
              </div>

              <div className="flex justify-between items-center pt-2">
                <button
                  onClick={() => setTutorialStep((prev) => Math.max(0, prev - 1))}
                  disabled={tutorialStep === 0}
                  className="text-xs text-gray-400 hover:text-gray-600 disabled:opacity-30"
                >
                  {language === 'ru' ? 'Назад' : 'Back'}
                </button>
                <button
                  onClick={() => {
                    if (tutorialStep < tutorialSteps.length - 1) {
                      setTutorialStep((prev) => prev + 1);
                    } else {
                      setTutorialStep(0);
                      setActiveTab('support');
                    }
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-1.5 rounded-lg flex items-center gap-1 transition-colors"
                >
                  {tutorialStep === tutorialSteps.length - 1 ? (language === 'ru' ? 'Закончить' : 'Finish') : (language === 'ru' ? 'Далее' : 'Next')}
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="bg-gray-50 p-2.5 text-center text-[10px] text-gray-400 border-t border-gray-100">
        Bazzone Virtual AI Engine v2.5. {language === 'ru' ? 'Кошелек:' : 'Wallet:'} <strong className="text-emerald-700">{walletBalance} сом</strong>
      </div>
    </div>
  );
}
