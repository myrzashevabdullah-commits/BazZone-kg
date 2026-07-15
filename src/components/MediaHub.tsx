import React, { useState, useEffect } from 'react';
import { Reel, LiveStream, Language } from '../types';
import { Play, Eye, Heart, MessageSquare, Send, Sparkles, User, Radio, Volume2 } from 'lucide-react';

interface MediaHubProps {
  language: Language;
}

export default function MediaHub({ language }: MediaHubProps) {
  const [activeStreamId, setActiveStreamId] = useState<string | null>('s1');
  const [chatInput, setChatInput] = useState('');
  const [streamChats, setStreamChats] = useState<Record<string, { user: string; text: string }[]>>({
    s1: [
      { user: 'Айбек', text: 'Почем помидоры оптом?' },
      { user: 'Chynara', text: 'Узгенские самые сладкие!' },
      { user: 'Ulan88', text: 'Доставка в 12мкр сколько займет?' },
    ],
    s2: [
      { user: 'Meerim', text: 'Каймак свежий сегодня?' },
      { user: 'Bakyt', text: 'Завтра приеду за бадом' },
    ],
    s3: [
      { user: 'Эльдар', text: 'Чеснок мешками продается?' },
    ],
  });

  // Simulated live viewers ticks
  const [liveViewers, setLiveViewers] = useState<Record<string, number>>({
    s1: 1420,
    s2: 852,
    s3: 412,
  });

  const liveStreams: LiveStream[] = [
    {
      id: 's1',
      titleEn: 'Live from Osh Bazaar: Southern tomato arrivals!',
      titleRu: 'Прямой эфир с Ошского: Свежий завоз узгенских томатов!',
      titleKg: 'Ош базарынан түз эфир: Жаңы Өзгөн помидорлору келди!',
      sellerName: 'Ислам аке',
      viewers: liveViewers.s1,
      marketName: 'Ошский Базар',
      category: 'Овощи',
      isLive: true,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    },
    {
      id: 's2',
      titleEn: 'Orto-Sai berries & organic honey showcase',
      titleRu: 'Орто-Сай: Лесная земляника и белый горный мед!',
      titleKg: 'Орто-Сай: Токой кулпунайы жана ак тоо балы!',
      sellerName: 'эже Салтанат',
      viewers: liveViewers.s2,
      marketName: 'Орто-Сай Базар',
      category: 'Мёд и ягоды',
      isLive: true,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    },
    {
      id: 's3',
      titleEn: 'Dordoy food plaza wholesale deliveries',
      titleRu: 'Дордой Опт: Специи, орехи и сухофрукты мешками!',
      titleKg: 'Дордой Опт: Татымалдар, жаңгактар жана кургатылган жемиштер!',
      sellerName: 'Адилет',
      viewers: liveViewers.s3,
      marketName: 'Дордой Опт',
      category: 'Сухофрукты',
      isLive: true,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    },
  ];

  const reels: Reel[] = [
    {
      id: 'r1',
      thumbnail: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=300',
      titleEn: 'Choosing the sweetest melons in Kyrgyzstan!',
      titleRu: 'Как правильно выбрать спелую дыню на Ошском?',
      titleKg: 'Ош базарынан таттуу коонду кантип тандаса болот?',
      sellerName: 'Дынный Король',
      likes: 384,
      commentsCount: 28,
      views: 12400,
    },
    {
      id: 'r2',
      thumbnail: 'https://images.unsplash.com/photo-1528750951167-53d473b03b99?auto=format&fit=crop&q=80&w=300',
      titleEn: 'How we make authentic mountain Kaymak cream',
      titleRu: 'Процесс приготовления густого домашнего каймака',
      titleKg: 'Калың үйдүн каймагын жасоо процесси',
      sellerName: 'Кочкор Сут',
      likes: 924,
      commentsCount: 84,
      views: 45200,
    },
    {
      id: 'r3',
      thumbnail: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=300',
      titleEn: 'Testing white At-Bashy honey purity!',
      titleRu: 'Проверка чистоты белого эспарцетового меда Ат-Баши',
      titleKg: 'Ат-Башынын ак эспарцет балынын тазалыгын текшерүү',
      sellerName: 'Алтын Аары',
      likes: 512,
      commentsCount: 19,
      views: 18900,
    },
  ];

  // Auto scroll comments in active stream for organic feel
  useEffect(() => {
    const interval = setInterval(() => {
      if (!activeStreamId) return;

      const randomCommentsEn = [
        'Is fast delivery available to Bishkek Park area?',
        'Best products ever!',
        'Can I pay with MBank online?',
        'Perfect, ordered 2 kgs!',
      ];
      const randomCommentsRu = [
        'Какая цена за ящик?',
        'Очень свежие на вид!',
        'Через МБанк онлайн оплатить можно?',
        'Заказал доставку через Яндекс, жду!',
      ];
      const randomCommentsKg = [
        'МБанк менен төлөсө болобу?',
        'Жеткирүү тез элеби?',
        'Абдан сонун өнүмдөр экен!',
        'Заказ бердим, рахмат!',
      ];

      const users = ['Улан', 'Бакыт', 'Нургиза', 'Айдана', 'Эсен', 'Камилла'];
      const randomUser = users[Math.floor(Math.random() * users.length)];
      
      const pool = language === 'ru' ? randomCommentsRu : language === 'kg' ? randomCommentsKg : randomCommentsEn;
      const randomText = pool[Math.floor(Math.random() * pool.length)];

      setStreamChats((prev) => ({
        ...prev,
        [activeStreamId]: [
          ...(prev[activeStreamId] || []),
          { user: randomUser, text: randomText },
        ].slice(-8), // keep last 8 comments
      }));

      // Tweak viewer counter slightly for realism
      setLiveViewers((prev) => ({
        ...prev,
        [activeStreamId]: Math.max(100, prev[activeStreamId] + (Math.random() > 0.5 ? 3 : -2)),
      }));

    }, 3500);

    return () => clearInterval(interval);
  }, [activeStreamId, language]);

  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || !activeStreamId) return;

    setStreamChats((prev) => ({
      ...prev,
      [activeStreamId]: [
        ...(prev[activeStreamId] || []),
        { user: 'Вы (Слушатель)', text: chatInput },
      ],
    }));
    setChatInput('');
  };

  const currentStream = liveStreams.find((s) => s.id === activeStreamId);

  return (
    <div className="space-y-6 animate-scaleUp">
      {/* Live Stream Section */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-5 md:p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-extrabold text-sm text-slate-800 flex items-center gap-2">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
              {language === 'ru' ? 'Прямой эфир с рынков' : language === 'kg' ? 'Базарлардан түз эфир' : 'Live Streams from Markets'}
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {language === 'ru' ? 'Смотрите товары в реальном времени напрямую от продавцов' : 'Watch product quality in real-time straight from traders'}
            </p>
          </div>
          <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-[10px] font-black tracking-wider animate-pulse flex items-center gap-1">
            <Radio className="w-3.5 h-3.5" /> LIVE
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main active stream player block */}
          <div className="lg:col-span-2 bg-slate-950 rounded-2xl relative overflow-hidden h-[280px] sm:h-[380px] shadow-xl flex flex-col justify-between p-4 text-white border border-slate-900">
            
            {/* Ambient Background Loop representation */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
              <img
                src={currentStream?.avatar || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600'}
                alt="Broadcast stream"
                className="w-full h-full object-cover filter blur-md scale-110"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Simulated Live Camera Grid & Indicators */}
            <div className="absolute inset-0 border border-red-500/10 rounded-2xl pointer-events-none flex items-center justify-center">
              <div className="text-center opacity-40 space-y-2">
                <Play className="w-10 h-10 text-white/40 mx-auto animate-pulse" />
                <p className="text-[9px] uppercase font-mono tracking-widest text-white/50">
                  {language === 'ru' ? 'Видеопоток подключен' : 'Camera Feed Connected'}
                </p>
              </div>
            </div>

            {/* Stream Badges */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="bg-red-600 text-white text-[9px] font-black px-2.5 py-0.5 rounded-lg uppercase tracking-wider flex items-center gap-1 shadow-md">
                  <Radio className="w-3 h-3" /> {language === 'ru' ? 'Эфир' : 'Live'}
                </span>
                <span className="bg-slate-950/80 text-white text-[9px] font-bold px-2 py-0.5 rounded-lg flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5 text-red-400" />
                  {currentStream ? liveViewers[currentStream.id] : 0} {language === 'ru' ? 'смотрят' : 'watching'}
                </span>
              </div>
              <span className="bg-green-600 text-white text-[9px] font-black px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-md">
                <Volume2 className="w-3.5 h-3.5 animate-bounce" /> {currentStream?.sellerName}
              </span>
            </div>

            {/* Bottom Stream Details */}
            <div className="relative z-10 space-y-1.5 bg-gradient-to-t from-slate-950/95 p-3 rounded-xl border border-white/5 backdrop-blur-xs">
              <p className="text-[10px] text-amber-300 font-extrabold tracking-wide uppercase">
                📍 {currentStream?.marketName}
              </p>
              <h4 className="font-extrabold text-xs sm:text-sm text-white">
                {language === 'ru' ? currentStream?.titleRu : language === 'kg' ? currentStream?.titleKg : currentStream?.titleEn}
              </h4>
            </div>
          </div>

          {/* Stream Live Chat Comments Panel */}
          <div className="bg-slate-50/70 rounded-2xl p-4 border border-slate-200/60 flex flex-col justify-between h-[280px] sm:h-[380px]">
            <div className="space-y-3">
              <div className="border-b border-slate-200/50 pb-2 flex items-center justify-between">
                <h4 className="font-bold text-[10px] text-slate-400 uppercase tracking-wider">
                  💬 {language === 'ru' ? 'Чат трансляции' : 'Live Stream Chat'}
                </h4>
                <span className="text-[10px] text-green-600 font-bold animate-pulse">● online</span>
              </div>

              {/* Chat Messages */}
              <div className="space-y-2 max-h-[190px] sm:max-h-[270px] overflow-y-auto pr-1 scrollbar-hide">
                {activeStreamId && streamChats[activeStreamId]?.map((c, i) => (
                  <div key={i} className="text-xs bg-white p-2.5 rounded-xl border border-slate-200/30 shadow-xs animate-fadeIn">
                    <strong className="text-green-700 block text-[9px] font-bold mb-0.5">{c.user}</strong>
                    <p className="text-slate-700 leading-relaxed text-[11px]">{c.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Input form */}
            <form onSubmit={handleSendComment} className="flex gap-1.5 pt-2 border-t border-slate-200/60">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={language === 'ru' ? 'Спросить продавца...' : 'Type comment...'}
                className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-green-500"
              />
              <button
                type="submit"
                className="bg-green-500 hover:bg-green-600 text-white p-2.5 rounded-xl transition-all cursor-pointer active:scale-95"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Other Streams Grid selector */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
          {liveStreams.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveStreamId(s.id)}
              className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                activeStreamId === s.id
                  ? 'border-green-500 bg-green-50/40 shadow-xs font-bold'
                  : 'border-slate-200/60 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <img src={s.avatar} alt={s.sellerName} className="w-7 h-7 rounded-xl object-cover border border-slate-200/60" referrerPolicy="no-referrer" />
                <div className="truncate">
                  <h5 className="font-extrabold text-xs text-slate-800 truncate">{s.sellerName}</h5>
                  <span className="text-[9px] text-slate-400 font-mono">📍 {s.marketName}</span>
                </div>
              </div>
              <p className="text-[10px] text-slate-500 font-semibold line-clamp-1">
                {language === 'ru' ? s.titleRu : language === 'kg' ? s.titleKg : s.titleEn}
              </p>
              <div className="flex items-center justify-between text-[9px] text-slate-400 mt-2 border-t border-slate-100 pt-1.5">
                <span className="text-red-500 font-black uppercase tracking-wider flex items-center gap-0.5 animate-pulse">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full" /> live
                </span>
                <span>{liveViewers[s.id]} смотрят</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Product Video Reels Section */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-5 md:p-6 shadow-sm">
        <h3 className="font-extrabold text-sm text-slate-800 mb-1 flex items-center gap-2">
          <Sparkles className="w-4.5 h-4.5 text-amber-500" />
          {language === 'ru' ? 'Рекламные видео Reels' : language === 'kg' ? 'Рекламалык Reels видеолор' : 'Product Video Reels'}
        </h3>
        <p className="text-[11px] text-slate-400 mb-4">
          {language === 'ru' ? 'Короткие увлекательные видеоролики о качестве продуктов прямо с грядок' : 'Fun short videos showcasing high-quality organic crops'}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {reels.map((r) => {
            const [liked, setLiked] = useState(false);
            const [likesCount, setLikesCount] = useState(r.likes);

            const handleLike = () => {
              if (liked) {
                setLikesCount((p) => p - 1);
              } else {
                setLikesCount((p) => p + 1);
              }
              setLiked(!liked);
            };

            return (
              <div
                key={r.id}
                className="bg-slate-950 rounded-2xl overflow-hidden relative h-[320px] shadow-lg group text-white flex flex-col justify-between p-5 border border-slate-900"
              >
                {/* Background image mimicking active reel frame */}
                <div className="absolute inset-0">
                  <img
                    src={r.thumbnail}
                    alt={r.titleRu}
                    className="w-full h-full object-cover filter brightness-[0.7] group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Top Statistics Overlay */}
                <div className="relative z-10 flex items-center justify-between text-[9px] font-bold bg-black/40 px-2.5 py-1 rounded-full backdrop-blur-sm self-start">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-amber-300" />
                    {r.views.toLocaleString()} {language === 'ru' ? 'просмотров' : 'views'}
                  </span>
                </div>

                {/* Central Play button */}
                <div className="relative z-10 self-center p-3.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/20 transition-all transform hover:scale-110 active:scale-95 pointer-events-none">
                  <Play className="w-8 h-8 text-white fill-white" />
                </div>

                {/* Bottom Details and interactive action columns */}
                <div className="relative z-10 space-y-2 bg-gradient-to-t from-black/95 p-3 rounded-xl border border-white/5">
                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <span className="text-[9px] text-amber-300 font-black flex items-center gap-1">
                        <User className="w-3 h-3" /> @{r.sellerName}
                      </span>
                      <h4 className="font-bold text-xs line-clamp-2 leading-relaxed text-white">
                        {language === 'ru' ? r.titleRu : language === 'kg' ? r.titleKg : r.titleEn}
                      </h4>
                    </div>

                    {/* Likes & comments side buttons */}
                    <div className="flex flex-col gap-3 items-center ml-2">
                      <button
                        onClick={handleLike}
                        className={`p-2 rounded-full backdrop-blur-sm transition-all cursor-pointer ${
                          liked ? 'bg-red-500 text-white' : 'bg-black/50 text-white hover:bg-black/70'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-white' : ''}`} />
                      </button>
                      <span className="text-[9px] font-mono">{likesCount}</span>

                      <button className="p-2 rounded-full bg-black/50 text-white hover:bg-black/70 backdrop-blur-sm cursor-pointer">
                        <MessageSquare className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-[9px] font-mono">{r.commentsCount}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
