import React, { useState } from 'react';
import { Product, Language } from '../types';
import { PlusCircle, Search, Phone, User, MapPin, Tag, Check, Sparkles, Filter } from 'lucide-react';

interface ClassifiedsProps {
  language: Language;
  ads: Product[];
  onAddAd: (ad: Omit<Product, 'id' | 'rating' | 'views'>) => void;
  onSelectProduct: (product: Product) => void;
  autoOpenCreateModal?: boolean;
  onCloseCreateModal?: () => void;
  onGoToMarket?: () => void;
}

export default function Classifieds({
  language,
  ads,
  onAddAd,
  onSelectProduct,
  autoOpenCreateModal = false,
  onCloseCreateModal,
  onGoToMarket,
}: ClassifiedsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);

  // Sync autoOpenCreateModal
  React.useEffect(() => {
    if (autoOpenCreateModal) {
      setShowAddModal(true);
    }
  }, [autoOpenCreateModal]);

  const handleCloseModal = () => {
    setShowAddModal(false);
    if (onCloseCreateModal) {
      onCloseCreateModal();
    }
  };

  // Form State
  const [titleEn, setTitleEn] = useState('');
  const [titleRu, setTitleRu] = useState('');
  const [titleKg, setTitleKg] = useState('');
  const [price, setPrice] = useState('');
  const [unit, setUnit] = useState('kg');
  const [category, setCategory] = useState('Vegetables');
  const [descriptionRu, setDescriptionRu] = useState('');
  const [descriptionKg, setDescriptionKg] = useState('');
  const [sellerName, setSellerName] = useState('');
  const [sellerPhone, setSellerPhone] = useState('');
  const [selectedImage, setSelectedImage] = useState('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400');
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  const categories = ['All', 'Vegetables', 'Fruits', 'Milk & Dairy', 'Meat', 'Honey', 'Dried Fruits'];

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleRu || !price || !sellerName || !sellerPhone) {
      setFormError(language === 'ru' ? 'Пожалуйста, заполните основные поля!' : 'Please fill out main fields!');
      return;
    }

    onAddAd({
      nameEn: titleEn || titleRu,
      nameRu: titleRu,
      nameKg: titleKg || titleRu,
      price: Number(price),
      unitEn: unit,
      unitRu: unit === 'kg' ? 'кг' : 'шт',
      unitKg: unit === 'kg' ? 'кг' : 'шт',
      category,
      image: selectedImage,
      marketId: 'osh', // default
      descriptionEn: descriptionRu,
      descriptionRu,
      descriptionKg: descriptionKg || descriptionRu,
      sellerName,
      sellerPhone,
      isLalafo: true,
    });

    setFormSuccess(true);
    setFormError('');
    setTimeout(() => {
      setShowAddModal(false);
      setFormSuccess(false);
      // Reset
      setTitleEn('');
      setTitleRu('');
      setTitleKg('');
      setPrice('');
      setSellerName('');
      setSellerPhone('');
      setDescriptionRu('');
      setDescriptionKg('');
    }, 1500);
  };

  const filteredAds = ads.filter((ad) => {
    const title = (language === 'ru' ? ad.nameRu : language === 'kg' ? ad.nameKg : ad.nameEn).toLowerCase();
    const matchesSearch = title.includes(searchTerm.toLowerCase()) || ad.sellerName?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || ad.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const productPresets = [
    { name: 'Картофель', img: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=300' },
    { name: 'Помидоры', img: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=300' },
    { name: 'Абрикосы', img: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&q=80&w=300' },
    { name: 'Горный Мед', img: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=300' },
    { name: 'Каймак Свежий', img: 'https://images.unsplash.com/photo-1528750951167-53d473b03b99?auto=format&fit=crop&q=80&w=300' },
  ];

  return (
    <div className="space-y-6 animate-scaleUp">
      {/* Back button */}
      {onGoToMarket && (
        <button
          onClick={onGoToMarket}
          className="flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-green-700 transition-all bg-white hover:bg-slate-50 border border-slate-200/80 px-4.5 py-2.5 rounded-2xl shadow-sm self-start cursor-pointer active:scale-95 duration-150"
        >
          <span className="text-sm">←</span>
          <span>{language === 'ru' ? 'Назад в Маркет (К покупкам)' : language === 'kg' ? 'Маркетке кайтуу (Сатып алууга)' : 'Back to Market (Shop)'}</span>
        </button>
      )}

      {/* Search and Post Header */}
      <div className="bg-slate-900 rounded-3xl p-6 text-white relative overflow-hidden shadow-xl border border-slate-800">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Sparkles className="w-48 h-48" />
        </div>
        <div className="relative z-10 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="px-2.5 py-1 text-[9px] bg-green-500 rounded-lg font-black uppercase tracking-wider">
                Bazzone Board
              </span>
              <h2 className="text-xl font-extrabold mt-1 text-white">
                {language === 'ru' ? 'Доска Объявлений Бишкека' : language === 'kg' ? 'Бишкек Жарнамалары' : 'Bishkek Classified Ads'}
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                {language === 'ru'
                  ? 'Продавайте излишки продуктов напрямую соседям. Без посредников и комиссий!'
                  : language === 'kg'
                  ? 'Жашылча-жемиштериңизди түз эле кошунаңызга сатыңыз. Ортомчусуз жана комиссиясыз!'
                  : 'Sell fresh backyard harvest directly to neighbors. No middlemen or fees!'}
              </p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-white hover:bg-slate-100 text-slate-950 font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-lg transition-all transform active:scale-95 duration-150 text-xs cursor-pointer"
            >
              <PlusCircle className="w-4 h-4 text-green-600" />
              {language === 'ru' ? 'Подать объявление' : language === 'kg' ? 'Жарнама кошуу' : 'Create Ad'}
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 max-w-2xl bg-white/10 p-1.5 rounded-2xl backdrop-blur-md border border-white/10">
            <div className="flex-1 relative">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-300" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={language === 'ru' ? 'Искать по объявлениям (картошка, мед, каймак...)' : 'Search ads (honey, potatoes, milk...)'}
                className="w-full bg-transparent pl-10 pr-4 py-2 text-xs text-white placeholder-slate-400 focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto py-1 sm:py-0 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-[10px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat === 'All' ? (language === 'ru' ? 'Все' : 'All') : cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Ads */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredAds.length > 0 ? (
          filteredAds.map((ad) => (
            <div
              key={ad.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/60 hover:border-green-300 hover:shadow-lg hover:shadow-green-50/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-44 bg-slate-50">
                  <img
                    src={ad.image}
                    alt={ad.nameRu}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-2 left-2 bg-amber-400 text-slate-950 text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-slate-900 animate-pulse" /> Bazzone
                  </span>
                  <span className="absolute bottom-2 right-2 bg-slate-950/80 text-white text-[9px] font-mono px-2 py-0.5 rounded-md">
                    {(ad.views || 10) + Math.floor(Math.random() * 5)} {language === 'ru' ? 'просмотров' : 'views'}
                  </span>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] bg-slate-100 text-slate-500 px-2.5 py-1 rounded-lg font-bold uppercase tracking-wider">
                      {ad.category}
                    </span>
                    <strong className="text-green-700 text-xs font-mono">
                      {ad.price} сом / {language === 'ru' ? ad.unitRu : language === 'kg' ? ad.unitKg : ad.unitEn}
                    </strong>
                  </div>

                  <h3 className="font-extrabold text-xs text-slate-800 line-clamp-1">
                    {language === 'ru' ? ad.nameRu : language === 'kg' ? ad.nameKg : ad.nameEn}
                  </h3>

                  <p className="text-[10px] text-slate-400 line-clamp-2 italic leading-relaxed">
                    "{language === 'ru' ? ad.descriptionRu : language === 'kg' ? ad.descriptionKg : ad.descriptionEn}"
                  </p>
                </div>
              </div>

              <div className="p-4 pt-0 border-t border-slate-50 bg-slate-50/30 flex flex-col gap-2">
                <div className="flex items-center justify-between text-[10px] py-1">
                  <span className="text-slate-400 flex items-center gap-1">
                    <User className="w-3.5 h-3.5" /> {ad.sellerName || 'Бишкекчанин'}
                  </span>
                  <a
                    href={`tel:${ad.sellerPhone}`}
                    className="text-green-600 font-extrabold hover:text-green-700 flex items-center gap-1"
                  >
                    <Phone className="w-3.5 h-3.5" /> {ad.sellerPhone}
                  </a>
                </div>

                <button
                  onClick={() => onSelectProduct(ad)}
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-xl text-xs font-bold transition-all cursor-pointer active:scale-95 duration-150"
                >
                  {language === 'ru' ? 'Купить напрямую' : language === 'kg' ? 'Сатып алуу' : 'Buy Directly'}
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-slate-400 font-medium">
            {language === 'ru' ? 'Объявлений по вашему запросу не найдено.' : 'No classified ads matched your filters.'}
          </div>
        )}
      </div>

      {/* Add Ad Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl animate-scaleUp overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <h3 className="font-extrabold text-sm text-slate-800 flex items-center gap-2">
                <PlusCircle className="text-green-500 w-5 h-5" />
                {language === 'ru' ? 'Подать новое объявление' : language === 'kg' ? 'Жаңы жарнама кошуу' : 'Create Classified Advertisement'}
              </h3>
              <button onClick={handleCloseModal} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4 mt-4 text-xs">
              {formError && <p className="text-red-500 font-bold">{formError}</p>}
              {formSuccess && (
                <div className="bg-green-50 text-green-800 p-3 rounded-xl font-bold flex items-center gap-2 border border-green-200 animate-fadeIn">
                  <Check className="w-4 h-4 text-green-600" />
                  {language === 'ru' ? 'Ваше объявление успешно добавлено!' : 'Published successfully!'}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Название (RU) *</label>
                  <input
                    type="text"
                    required
                    value={titleRu}
                    onChange={(e) => setTitleRu(e.target.value)}
                    placeholder="Например: Свежий картофель из огорода"
                    className="w-full bg-slate-50 border border-slate-200/60 rounded-xl p-2.5 focus:outline-none focus:border-green-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Название (KG)</label>
                  <input
                    type="text"
                    value={titleKg}
                    onChange={(e) => setTitleKg(e.target.value)}
                    placeholder="Мисалы: Жаңы картошка бакчадан"
                    className="w-full bg-slate-50 border border-slate-200/60 rounded-xl p-2.5 focus:outline-none focus:border-green-500 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Цена (сом) *</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="Например: 80"
                    className="w-full bg-slate-50 border border-slate-200/60 rounded-xl p-2.5 focus:outline-none focus:border-green-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Единица *</label>
                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200/60 rounded-xl p-2.5 focus:outline-none focus:border-green-500 focus:bg-white"
                  >
                    <option value="kg">кг</option>
                    <option value="pc">шт</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Категория</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200/60 rounded-xl p-2.5 focus:outline-none focus:border-green-500 focus:bg-white"
                  >
                    <option value="Vegetables">Овощи (Vegetables)</option>
                    <option value="Fruits">Фрукты (Fruits)</option>
                    <option value="Milk & Dairy">Молочные (Dairy)</option>
                    <option value="Meat">Мясо (Meat)</option>
                    <option value="Honey">Мед (Honey)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Ваше Имя *</label>
                  <input
                    type="text"
                    required
                    value={sellerName}
                    onChange={(e) => setSellerName(e.target.value)}
                    placeholder="Айбек"
                    className="w-full bg-slate-50 border border-slate-200/60 rounded-xl p-2.5 focus:outline-none focus:border-green-500 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Номер телефона *</label>
                <input
                  type="tel"
                  required
                  value={sellerPhone}
                  onChange={(e) => setSellerPhone(e.target.value)}
                  placeholder="+996 (555) 12-34-56"
                  className="w-full bg-slate-50 border border-slate-200/60 rounded-xl p-2.5 focus:outline-none focus:border-green-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Описание объявления</label>
                <textarea
                  value={descriptionRu}
                  onChange={(e) => setDescriptionRu(e.target.value)}
                  placeholder="Опишите ваши продукты, условия полива, местонахождение в Бишкеке..."
                  rows={3}
                  className="w-full bg-slate-50 border border-slate-200/60 rounded-xl p-2.5 focus:outline-none focus:border-green-500 focus:bg-white"
                />
              </div>

              {/* Photo Presets */}
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Фото продукта</label>
                <div className="grid grid-cols-5 gap-1.5 mt-1">
                  {productPresets.map((preset) => (
                    <button
                      type="button"
                      key={preset.name}
                      onClick={() => setSelectedImage(preset.img)}
                      className={`relative rounded-xl overflow-hidden h-12 border-2 transition-all cursor-pointer ${
                        selectedImage === preset.img ? 'border-green-500 scale-105 shadow-sm' : 'border-transparent'
                      }`}
                    >
                      <img src={preset.img} alt={preset.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 cursor-pointer"
                >
                  {language === 'ru' ? 'Отмена' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl shadow-md cursor-pointer active:scale-95 duration-150"
                >
                  {language === 'ru' ? 'Опубликовать' : 'Publish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Simple absolute close helper
function X({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.1} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
