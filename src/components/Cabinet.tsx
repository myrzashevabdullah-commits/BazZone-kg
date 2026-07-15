import React, { useState } from 'react';
import { Language, AppTheme, Wallpaper, Order, AppNotification } from '../types';
import { User, ClipboardList, Shield, Palette, HelpCircle, AlertTriangle, Check, Trash2, Globe, Sparkles, LogOut, Sun, Moon } from 'lucide-react';

interface CabinetProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  theme: AppTheme;
  onChangeTheme: (theme: AppTheme) => void;
  wallpaper: Wallpaper;
  onChangeWallpaper: (wp: Wallpaper) => void;
  orders: Order[];
  isVip: boolean;
  onSubscribe: () => void;
  onDeleteAccount: () => void;
  notifications: AppNotification[];
}

export default function Cabinet({
  language,
  onChangeLanguage,
  theme,
  onChangeTheme,
  wallpaper,
  onChangeWallpaper,
  orders,
  isVip,
  onSubscribe,
  onDeleteAccount,
  notifications,
}: CabinetProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'appearance' | 'faq' | 'security'>('profile');
  
  // Profile Form states
  const [username, setUsername] = useState('Абдулла Мырзашев');
  const [email, setEmail] = useState('myrzashevabdullah@gmail.com');
  const [phone, setPhone] = useState('+996 (555) 77-88-99');
  const [address, setAddress] = useState('г. Бишкек, 7-й микрорайон, д. 24, кв. 12');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // FAQ list
  const faqs = [
    {
      qEn: 'What is Bazzone Market?',
      qRu: 'Что такое Bazzone Маркет?',
      qKg: 'Bazzone Маркети деген эмне?',
      aEn: 'It is a modern hyper-local platform where you can buy fresh farm crops directly from major markets in Bishkek or sell your garden produce directly on the board.',
      aRu: 'Это современный гиперлокальный маркетплейс, где можно заказать доставку свежих овощей и фруктов со всех рынков Бишкека или разместить свои собственные объявления о продаже.',
      aKg: 'Бул Бишкектин бардык базарларынан жаңы жашылча-жемиштерди жеткирүү менен сатып алууга же өз жарнамаларыңызды жайгаштырууга мүмкүнчүлүк берген заманбап кыргыз платформасы.',
    },
    {
      qEn: 'Which delivery services are integrated?',
      qRu: 'Какая доставка доступна в приложении?',
      qKg: 'Кандай жеткирүү түрлөрү бар?',
      aEn: 'We support Yandex Cargo Taxi (for large volumes), Glovo (for cafe food, fast delivery), and our own Bazzone Courier service.',
      aRu: 'Мы поддерживаем интеграцию с Яндекс Доставкой (Грузовое такси), сервисом Glovo, а также собственной курьерской службой Bazzone.',
      aKg: 'Биз Яндекс Жеткирүү (Жүк таксиси), Glovo кызматы жана Bazzone жеке курьердик кызматы менен интеграцияны колдойбуз.',
    },
    {
      qEn: 'How can I pay for my orders?',
      qRu: 'Как оплатить онлайн покупки?',
      qKg: 'Кантип онлайн төлөсөм болот?',
      aEn: 'You can use the simulated Bazzone Wallet or use the virtual MBank online payment gateway for secure transactions.',
      aRu: 'Вы можете оплачивать покупки со своего виртуального кошелька Bazzone или воспользоваться шлюзом МБанк Онлайн.',
      aKg: 'Сиз Bazzone капчыгыңыздагы каражаттар же МБанк Онлайн системасы аркылуу заказды коопсуз төлөй аласыз.',
    },
  ];

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const menuItems = [
    { id: 'profile', label: language === 'ru' ? 'Личные данные' : language === 'kg' ? 'Жеке маалымат' : 'Personal Data', icon: User },
    { id: 'orders', label: language === 'ru' ? 'История заказов' : language === 'kg' ? 'Заказдардын тарыхы' : 'Order History', icon: ClipboardList, badge: orders.length > 0 ? orders.length : null },
    { id: 'appearance', label: language === 'ru' ? 'Оформление и обои' : language === 'kg' ? 'Кооздоо жана Обои' : 'Appearance & Wallpapers', icon: Palette },
    { id: 'faq', label: language === 'ru' ? 'Вопросы и ответы' : language === 'kg' ? 'Көп суроолор' : 'FAQs', icon: HelpCircle },
    { id: 'security', label: language === 'ru' ? 'Безопасность' : 'Security & Account', icon: Shield },
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-4 min-h-[480px]">
      
      {/* Side Menu Navigation */}
      <div className="bg-slate-50/70 p-5 border-r border-slate-200/80 space-y-1.5">
        <div className="flex items-center gap-3 pb-4 mb-4 border-b border-slate-200">
          <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center text-white font-extrabold text-xs shadow-md shadow-green-100">
            {username.slice(0, 2).toUpperCase()}
          </div>
          <div className="truncate">
            <h4 className="font-extrabold text-xs text-slate-800">{username}</h4>
            <span className="text-[9px] text-slate-400 font-mono truncate block mt-0.5">{email}</span>
          </div>
        </div>

        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full py-2.5 px-3.5 text-xs font-semibold rounded-xl flex items-center gap-2 transition-all border cursor-pointer ${
                activeTab === item.id 
                  ? 'bg-green-50 text-green-700 border-green-200/40 font-bold shadow-xs' 
                  : 'text-slate-600 border-transparent hover:bg-slate-100/50 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
              {item.badge && (
                <span className="bg-green-600 text-white text-[9px] rounded-full h-4.5 w-4.5 flex items-center justify-center ml-auto font-bold font-mono">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main Panel Content Area */}
      <div className="col-span-3 p-6 text-xs">
        
        {/* Profile/Personal Data Form */}
        {activeTab === 'profile' && (
          <div className="space-y-6 animate-scaleUp">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-green-50 border border-green-100 rounded-2xl p-5">
              <div className="space-y-1">
                <span className="px-2.5 py-0.5 text-[9px] bg-green-600 text-white font-extrabold rounded-full uppercase tracking-wider">
                  Bazzone Premium
                </span>
                <h4 className="font-extrabold text-xs text-slate-800 mt-1">
                  {language === 'ru' ? 'Подписка Bazzone VIP' : language === 'kg' ? 'Bazzone VIP жазылуусу' : 'Bazzone VIP Subscription'}
                </h4>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  {language === 'ru' 
                    ? 'Бесплатная доставка Glovo/Яндекс и нулевая комиссия на продажу ваших товаров.'
                    : 'Free deliveries on Yandex/Glovo and 0% commission on P2P classifieds.'}
                </p>
              </div>
              <button
                onClick={onSubscribe}
                disabled={isVip}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-all transform active:scale-95 whitespace-nowrap cursor-pointer ${
                  isVip ? 'bg-green-600 text-white pointer-events-none' : 'bg-amber-400 hover:bg-amber-500 text-slate-950 shadow-md shadow-amber-100'
                }`}
              >
                {isVip ? (language === 'ru' ? 'Активна ✓' : 'Active ✓') : (language === 'ru' ? 'Активировать за 199 сом/мес' : 'Activate for 199 KGS')}
              </button>
            </div>

            <form onSubmit={handleSaveChanges} className="space-y-4">
              <h4 className="font-extrabold text-xs text-slate-800 border-b border-slate-100 pb-2">
                {language === 'ru' ? 'Редактировать личные данные' : 'Edit Personal Data'}
              </h4>

              {saveSuccess && (
                <p className="text-green-700 font-bold bg-green-50 p-2.5 rounded-xl flex items-center gap-1.5 animate-fadeIn">
                  <Check className="w-4 h-4 text-green-600" />
                  {language === 'ru' ? 'Изменения успешно сохранены!' : 'Profile updated successfully!'}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Имя пользователя</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200/60 rounded-xl p-2.5 text-xs focus:outline-none focus:border-green-500 focus:bg-white transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Электронная почта</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200/60 rounded-xl p-2.5 text-xs focus:outline-none focus:border-green-500 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Номер телефона</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200/60 rounded-xl p-2.5 text-xs focus:outline-none focus:border-green-500 focus:bg-white transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Основной адрес доставки в Бишкеке</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200/60 rounded-xl p-2.5 text-xs focus:outline-none focus:border-green-500 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-between items-center">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onChangeLanguage('ru')}
                    className={`px-3 py-1.5 text-[10px] font-bold rounded-lg flex items-center gap-1 border transition-all ${
                      language === 'ru' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    🇷🇺 РУ
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLanguage('kg')}
                    className={`px-3 py-1.5 text-[10px] font-bold rounded-lg flex items-center gap-1 border transition-all ${
                      language === 'kg' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    🇰🇬 КГ
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLanguage('en')}
                    className={`px-3 py-1.5 text-[10px] font-bold rounded-lg flex items-center gap-1 border transition-all ${
                      language === 'en' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    🇺🇸 EN
                  </button>
                </div>

                <button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700 text-white font-bold px-5 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer active:scale-95 duration-150"
                >
                  {language === 'ru' ? 'Сохранить изменения' : 'Save changes'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Order History Panel */}
        {activeTab === 'orders' && (
          <div className="space-y-4 animate-scaleUp">
            <h4 className="font-extrabold text-xs text-slate-800 border-b border-slate-100 pb-2 flex items-center justify-between">
              <span>{language === 'ru' ? 'История заказов и доставок' : 'Order History'}</span>
              <span className="text-[10px] text-slate-400 font-mono">Bishkek delivery channels</span>
            </h4>

            <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
              {orders.length > 0 ? (
                orders.map((o) => (
                  <div key={o.id} className="bg-slate-50/50 rounded-2xl p-4 border border-slate-200/50 shadow-xs space-y-3">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-mono text-slate-400">ID: {o.id}</span>
                      <span className="text-slate-400 font-medium">{o.date}</span>
                    </div>

                    <div className="border-b border-slate-100 pb-2.5">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                        {language === 'ru' ? 'Товары в заказе:' : 'Items ordered:'}
                      </p>
                      <div className="space-y-1.5">
                        {o.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between font-semibold text-[11px] text-slate-700">
                            <span>{language === 'ru' ? item.nameRu : language === 'kg' ? item.nameKg : item.nameEn} (x{item.quantity})</span>
                            <span className="font-mono text-slate-900">{item.price * item.quantity} сом</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[10px] pt-1">
                      <div>
                        <span className="text-slate-400">{language === 'ru' ? 'Способ доставки:' : 'Delivery via:'}</span>
                        <strong className="block text-green-800">{o.deliveryType}</strong>
                      </div>
                      <div className="sm:text-right">
                        <span className="text-slate-400">{language === 'ru' ? 'Сумма к оплате:' : 'Total paid:'}</span>
                        <strong className="block text-green-700 font-mono text-xs">{o.total + o.deliveryFee} сом</strong>
                      </div>
                    </div>

                    <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-slate-200/50 text-[9px]">
                      <span className="text-slate-400">Адрес доставки:</span>
                      <span className="font-bold text-slate-700 truncate max-w-[200px]">{o.address}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-slate-400 space-y-1">
                  <ClipboardList className="w-10 h-10 text-slate-300 mx-auto" />
                  <p className="font-bold text-xs text-slate-500 mt-2">
                    {language === 'ru' ? 'Заказов пока не было' : 'No order history yet'}
                  </p>
                  <p className="text-[10px] text-slate-400">
                    {language === 'ru' ? 'Закажите продукты в Маркете с экспресс-доставкой!' : 'Purchase items in the Market to test checkout!'}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Appearance & Wallpaper custom options */}
        {activeTab === 'appearance' && (
          <div className="space-y-6 animate-scaleUp">
            <div className="space-y-2.5">
              <h4 className="font-extrabold text-xs text-slate-800 border-b border-slate-100 pb-2">
                {language === 'ru' ? 'Контроль света и цветовой темы' : 'Light Control & Colors'}
              </h4>
              <p className="text-slate-400 text-[10px] leading-relaxed">
                {language === 'ru' ? 'Переключайте темы, чтобы глазам было комфортно смотреть рекламу' : 'Toggle dark mode or warm themes for eyes protection'}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                {[
                  { id: 'light', name: 'Светлая', icon: Sun },
                  { id: 'dark', name: 'Темная', icon: Moon },
                  { id: 'emerald', name: 'Fresh Green', icon: Sparkles },
                  { id: 'soft-warm', name: 'Мягкая теплая', icon: Sparkles },
                ].map((th) => {
                  const IconComp = th.icon;
                  return (
                    <button
                      type="button"
                      key={th.id}
                      onClick={() => onChangeTheme(th.id as AppTheme)}
                      className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center gap-1.5 focus:outline-none cursor-pointer ${
                        theme === th.id
                          ? 'border-green-500 bg-green-50/55 text-green-700 shadow-xs font-bold'
                          : 'border-slate-100 bg-white hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      <IconComp className="w-4.5 h-4.5 text-green-600" />
                      <span className="text-[10px]">{th.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <h4 className="font-extrabold text-xs text-slate-800 border-b border-slate-100 pb-2">
                {language === 'ru' ? 'Поменять фоновые обои' : 'Change Background Wallpaper'}
              </h4>
              <p className="text-slate-400 text-[10px] leading-relaxed">
                {language === 'ru' ? 'Выберите красивый фон для всего сайта Bazzone' : 'Set a custom beautiful backdrop wallpaper for the Bazzone interface'}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-1">
                {[
                  { id: 'default', name: 'Стандарт', css: 'bg-slate-50' },
                  { id: 'fresh-green', name: 'Свежая зелень', css: 'bg-emerald-50/55' },
                  { id: 'sunny-yellow', name: 'Спелая дыня', css: 'bg-amber-50/50' },
                  { id: 'minimal-grey', name: 'Серый шелк', css: 'bg-zinc-100' },
                  { id: 'warm-sunset', name: 'Закат', css: 'bg-orange-50/40' },
                ].map((wp) => (
                  <button
                    type="button"
                    key={wp.id}
                    onClick={() => onChangeWallpaper(wp.id as Wallpaper)}
                    className={`p-2.5 rounded-xl border text-center transition-all focus:outline-none cursor-pointer ${
                      wallpaper === wp.id
                        ? 'border-green-500 ring-2 ring-green-500/10 font-bold'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className={`h-6 rounded mb-1.5 border border-slate-200/50 ${wp.css}`} />
                    <span className="text-[9px] text-slate-700 block truncate">{wp.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* FAQs list */}
        {activeTab === 'faq' && (
          <div className="space-y-4 animate-scaleUp">
            <h4 className="font-extrabold text-xs text-slate-800 border-b border-slate-100 pb-2">
              {language === 'ru' ? 'Часто задаваемые вопросы (FAQ)' : 'Frequently Asked Questions'}
            </h4>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-slate-50/50 rounded-2xl p-4 border border-slate-200/50">
                  <h5 className="font-bold text-xs text-slate-800 mb-1.5">
                    ❓ {language === 'ru' ? faq.qRu : language === 'kg' ? faq.qKg : faq.qEn}
                  </h5>
                  <p className="text-slate-500 leading-relaxed text-[11px] italic">
                    "{language === 'ru' ? faq.aRu : language === 'kg' ? faq.aKg : faq.aEn}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Security & Account deleting */}
        {activeTab === 'security' && (
          <div className="space-y-4 animate-scaleUp">
            <h4 className="font-extrabold text-xs text-slate-800 border-b border-slate-100 pb-2">
              {language === 'ru' ? 'Управление аккаунтом' : 'Account Management'}
            </h4>

            <div className="bg-red-50/60 border border-red-100 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-red-800 font-extrabold flex items-center gap-1.5 text-xs">
                  <AlertTriangle className="w-4.5 h-4.5 text-red-600 animate-bounce" />
                  {language === 'ru' ? 'Удалить учетную запись' : 'Delete Account'}
                </p>
                <p className="text-[10px] text-red-600 leading-relaxed">
                  {language === 'ru'
                    ? 'Это действие необратимо. Будет стерт кошелек, история MBank и все ваши объявления.'
                    : 'This action is irreversible. All MBank transaction history and your announcements will be purged.'}
                </p>
              </div>

              <button
                type="button"
                onClick={onDeleteAccount}
                className="bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm whitespace-nowrap transition-all transform active:scale-95 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                {language === 'ru' ? 'Удалить аккаунт' : 'Delete Account'}
              </button>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
