import React, { useState } from 'react';
import { MarketPlace, Language } from '../types';
import { bishkekMarkets } from '../data/markets';
import { MapPin, Info, Store, Eye, TrendingUp } from 'lucide-react';

interface InteractiveMapProps {
  language: Language;
  selectedMarketId: string | null;
  onSelectMarket: (marketId: string | null) => void;
}

export default function InteractiveMap({
  language,
  selectedMarketId,
  onSelectMarket,
}: InteractiveMapProps) {
  const [hoveredMarket, setHoveredMarket] = useState<MarketPlace | null>(null);

  // Approximate pricing indexes for realism
  const marketStats: Record<string, { tomatoes: number; potatoes: number; meat: number; status: string }> = {
    osh: { tomatoes: 110, potatoes: 40, meat: 680, status: 'Очень загружен • Живые цены' },
    ortosai: { tomatoes: 130, potatoes: 50, meat: 720, status: 'Средняя загруженность • Премиум' },
    alamedin: { tomatoes: 115, potatoes: 45, meat: 670, status: 'Свободно • Свежий завоз' },
    dordoy: { tomatoes: 95, potatoes: 35, meat: 640, status: 'Доп. оптовые скидки' },
    akemir: { tomatoes: 140, potatoes: 55, meat: 750, status: 'Загружен • Элитное качество' },
  };

  const currentMarket = bishkekMarkets.find((m) => m.id === (selectedMarketId || 'osh'));

  return (
    <div id="interactive-map-section" className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-5 md:p-6 animate-scaleUp">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
        <div>
          <h3 className="font-extrabold text-sm text-slate-800 flex items-center gap-2">
            <MapPin className="text-green-500 w-5 h-5 animate-pulse" />
            {language === 'ru' ? 'Интерактивная карта рынков Бишкека' : language === 'kg' ? 'Бишкек базарларынын интерактивдүү картасы' : 'Interactive Map of Bishkek Markets'}
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">
            {language === 'ru' ? 'Нажмите на маркер, чтобы отфильтровать товары по рынку' : language === 'kg' ? 'Базарды тандоо үчүн маркерди басыңыз' : 'Click a marker to filter products by that market'}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {bishkekMarkets.map((m) => (
            <button
              key={m.id}
              onClick={() => onSelectMarket(m.id === selectedMarketId ? null : m.id)}
              className={`px-3 py-1.5 text-[11px] font-bold rounded-xl transition-all cursor-pointer ${
                selectedMarketId === m.id
                  ? 'bg-green-500 text-white shadow-xs'
                  : 'bg-slate-50 border border-slate-200/60 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {language === 'ru' ? m.nameRu : language === 'kg' ? m.nameKg : m.nameEn}
            </button>
          ))}
          {selectedMarketId && (
            <button
              onClick={() => onSelectMarket(null)}
              className="px-3 py-1.5 text-[11px] font-bold rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition-colors cursor-pointer"
            >
              {language === 'ru' ? 'Сбросить' : language === 'kg' ? 'Тазалоо' : 'Reset'}
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* SVG Map of Bishkek */}
        <div className="lg:col-span-2 relative bg-green-50/45 rounded-2xl overflow-hidden border border-green-100 h-[280px] md:h-[350px] shadow-inner flex items-center justify-center">
          
          {/* Grid lines and roads for Kyrgyz city map feeling */}
          <div className="absolute inset-0 pointer-events-none opacity-40">
            {/* Chuy Avenue (Horizontal) */}
            <div className="absolute w-full h-[3px] bg-green-200/50 top-[50%] left-0">
              <span className="absolute left-4 -top-4 text-[8px] font-mono font-black text-green-800/80 tracking-wider">пр. ЧУЙ / CHUY AVE</span>
            </div>
            {/* Jibek Jolu Avenue (Horizontal North) */}
            <div className="absolute w-full h-[3px] bg-green-200/50 top-[25%] left-0">
              <span className="absolute left-4 -top-4 text-[8px] font-mono font-black text-green-800/80 tracking-wider">пр. ЖИБЕК ЖОЛУ / JIBEK JOLU</span>
            </div>
            {/* Manas Ave (Vertical West) */}
            <div className="absolute h-full w-[3px] bg-green-200/50 top-0 left-[30%]">
              <span className="absolute left-1.5 bottom-6 text-[8px] font-mono font-black text-green-800/80 tracking-wider origin-left rotate-90 whitespace-nowrap">пр. МАНАСА / MANAS AVE</span>
            </div>
            {/* Sovetskaya / Baitik Baatyr (Vertical East) */}
            <div className="absolute h-full w-[3px] bg-green-200/50 top-0 left-[60%]">
              <span className="absolute left-1.5 bottom-6 text-[8px] font-mono font-black text-green-800/80 tracking-wider origin-left rotate-90 whitespace-nowrap">ул. СОВЕТСКАЯ / SOVETSKAYA</span>
            </div>
            {/* Southern Microdistricts indicator */}
            <div className="absolute bottom-4 right-4 text-[9px] font-mono font-black text-green-800/60 bg-green-100/50 px-2 py-0.5 rounded">
              ЮЖНЫЕ МКР / SOUTH DISTRICTS
            </div>
          </div>

          {/* Map Pins */}
          {bishkekMarkets.map((market) => {
            const isSelected = selectedMarketId === market.id;
            const isHovered = hoveredMarket?.id === market.id;
            const stats = marketStats[market.id];
            
            return (
              <div
                key={market.id}
                style={{ left: `${market.coordinates.x}%`, top: `${market.coordinates.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                onMouseEnter={() => setHoveredMarket(market)}
                onMouseLeave={() => setHoveredMarket(null)}
              >
                <button
                  onClick={() => onSelectMarket(isSelected ? null : market.id)}
                  className="relative group focus:outline-none flex flex-col items-center cursor-pointer"
                >
                  {/* Pulse Effect */}
                  <span className={`absolute inline-flex h-8 w-8 rounded-full opacity-75 animate-ping ${isSelected ? 'bg-green-400' : 'bg-amber-400'}`} />
                  
                  {/* Marker Pin Icon */}
                  <div className={`relative p-2 rounded-full shadow-md transition-transform duration-200 transform hover:scale-110 ${
                    isSelected ? 'bg-green-600 text-white scale-110' : 'bg-white text-green-600 border border-green-100'
                  }`}>
                    <Store className="w-4 h-4" />
                  </div>

                  {/* Tiny Name Label */}
                  <span className={`mt-1.5 text-[9px] font-bold px-2 py-0.5 rounded-lg shadow-sm whitespace-nowrap transition-all duration-200 ${
                    isSelected ? 'bg-green-600 text-white' : 'bg-slate-900 text-white'
                  }`}>
                    {language === 'ru' ? market.nameRu : language === 'kg' ? market.nameKg : market.nameEn}
                  </span>
                </button>
              </div>
            );
          })}

          {/* Quick Hover Tooltip */}
          {hoveredMarket && (
            <div className="absolute top-4 left-4 bg-slate-950/95 text-white p-3 rounded-xl text-[11px] shadow-lg max-w-[200px] z-20 border border-slate-800 pointer-events-none animate-fadeIn">
              <p className="font-extrabold text-green-400">
                {language === 'ru' ? hoveredMarket.nameRu : language === 'kg' ? hoveredMarket.nameKg : hoveredMarket.nameEn}
              </p>
              <p className="text-[10px] text-slate-400 mt-1">{hoveredMarket.location}</p>
              <div className="mt-1.5 pt-1.5 border-t border-slate-800 flex justify-between text-[10px]">
                <span>Картофель:</span>
                <span className="font-semibold text-amber-300">{marketStats[hoveredMarket.id]?.potatoes} сом/кг</span>
              </div>
            </div>
          )}
        </div>

        {/* Selected Market Info Panel */}
        {currentMarket && (
          <div className="bg-slate-50/70 rounded-2xl p-5 border border-slate-200/60 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 text-[9px] font-black bg-green-500 text-white rounded-lg uppercase tracking-wider">
                  {language === 'ru' ? 'Активный рынок' : language === 'kg' ? 'Активдүү базар' : 'Active Market'}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">ID: {currentMarket.id}</span>
              </div>
              <h4 className="font-extrabold text-xs sm:text-sm text-slate-800">
                {language === 'ru' ? currentMarket.nameRu : language === 'kg' ? currentMarket.nameKg : currentMarket.nameEn}
              </h4>
              <p className="text-[11px] text-green-700 font-semibold mb-3 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> {currentMarket.location}
              </p>
              
              <p className="text-[11px] text-slate-500 leading-relaxed mb-4 italic">
                "{language === 'ru' ? currentMarket.descriptionRu : language === 'kg' ? currentMarket.descriptionKg : currentMarket.descriptionEn}"
              </p>

              <div className="space-y-2.5 mb-4">
                <div className="flex items-center justify-between text-[11px] bg-white p-2.5 rounded-xl border border-slate-200/50">
                  <span className="text-slate-400 flex items-center gap-1"><Info className="w-3.5 h-3.5" /> {language === 'ru' ? 'Чем знаменит' : language === 'kg' ? 'Өзгөчөлүгү' : 'Famous for'}</span>
                  <span className="font-bold text-slate-700 text-right">
                    {language === 'ru' ? currentMarket.famousForRu : language === 'kg' ? currentMarket.famousForKg : currentMarket.famousForEn}
                  </span>
                </div>
                
                <div className="bg-white p-3 rounded-xl border border-slate-200/50 text-[11px]">
                  <p className="font-bold text-slate-700 mb-2 flex items-center gap-1 text-[10px]">
                    <TrendingUp className="w-3.5 h-3.5 text-green-500" />
                    {language === 'ru' ? 'Ориентировочные цены дня' : language === 'kg' ? 'Күндүн орточо баалары' : 'Estimated Daily Prices'}
                  </p>
                  <div className="grid grid-cols-3 gap-1.5 text-[10px] text-slate-400">
                    <div className="text-center p-1.5 bg-slate-50 rounded-lg">
                      <span className="block text-[9px] text-slate-400">Картофель</span>
                      <strong className="text-slate-700 font-bold font-mono text-[11px]">{marketStats[currentMarket.id]?.potatoes} сом</strong>
                    </div>
                    <div className="text-center p-1.5 bg-slate-50 rounded-lg">
                      <span className="block text-[9px] text-slate-400">Помидоры</span>
                      <strong className="text-slate-700 font-bold font-mono text-[11px]">{marketStats[currentMarket.id]?.tomatoes} сом</strong>
                    </div>
                    <div className="text-center p-1.5 bg-slate-50 rounded-lg">
                      <span className="block text-[9px] text-slate-400">Мясо (кг)</span>
                      <strong className="text-slate-700 font-bold font-mono text-[11px]">{marketStats[currentMarket.id]?.meat} сом</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200/50 flex items-center justify-between text-[10px] text-slate-500">
              <span className="flex items-center gap-1 font-semibold">
                <Eye className="w-3.5 h-3.5 text-green-600" />
                {marketStats[currentMarket.id]?.status}
              </span>
              <button
                onClick={() => onSelectMarket(null)}
                className="text-green-600 hover:text-green-700 font-extrabold cursor-pointer"
              >
                {language === 'ru' ? 'Все товары' : language === 'kg' ? 'Баардык товарлар' : 'Show all goods'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
