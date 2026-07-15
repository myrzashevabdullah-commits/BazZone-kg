import React, { useState, useEffect } from 'react';
import {
  Language,
  AppTheme,
  Wallpaper,
  Product,
  WalletState,
  Order,
  AppNotification,
  SupportMessage,
} from './types';
import { initialProducts, bishkekMarkets } from './data/markets';
import { translations } from './translations';
import InteractiveMap from './components/InteractiveMap';
import Classifieds from './components/Classifieds';
import MediaHub from './components/MediaHub';
import WalletHub from './components/WalletHub';
import Cabinet from './components/Cabinet';
import AiAssistant from './components/AiAssistant';
import {
  ShoppingBag,
  Store,
  Video,
  Wallet,
  User,
  MapPin,
  Flame,
  Clock,
  Sparkles,
  ShoppingBag as CartIcon,
  Plus,
  PlusCircle,
  Minus,
  Check,
  Megaphone,
  Bell,
  MessageSquare,
  Volume2,
  X,
  Send,
  HelpCircle,
  Truck,
  FileText,
  Play,
  Radio,
  Eye,
  Heart
} from 'lucide-react';

export default function App() {
  // --- Core Application States ---
  const [language, setLanguage] = useState<Language>('ru');
  const [theme, setTheme] = useState<AppTheme>('emerald');
  const [wallpaper, setWallpaper] = useState<Wallpaper>('minimal-grey');
  const [activeTab, setActiveTab] = useState<'market' | 'classifieds' | 'map' | 'media' | 'wallet' | 'cabinet'>('market');

  // Products and Classifieds State
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [ads, setAds] = useState<Product[]>(() => {
    // Inject some simulated Lalafо P2P ads
    return [
      {
        id: 'ad1',
        nameEn: 'Fresh Uzgen Tomatoes from my garden',
        nameRu: 'Домашние помидоры из Узгена',
        nameKg: 'Өзгөн үй помидорлору',
        price: 95,
        unitEn: 'kg',
        unitRu: 'кг',
        unitKg: 'кг',
        category: 'Vegetables',
        image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=300',
        rating: 4.8,
        marketId: 'osh',
        descriptionEn: 'Grown entirely on pure spring water in my backyard. Very sweet!',
        descriptionRu: 'Выращены на родниковой воде у себя во дворе в Узгене. Ароматные, сладкие, без нитратов!',
        descriptionKg: 'Өзгөндө өз короомдо булак суусу менен өстүрүлгөн. Абдан таттуу!',
        sellerName: 'Адилет Мырзаев',
        sellerPhone: '+996 (707) 55-66-77',
        isLalafo: true,
        views: 142,
      },
      {
        id: 'ad2',
        nameEn: 'Pure Mountain Honey (Naryn)',
        nameRu: 'Чистый горный мед из Нарына',
        nameKg: 'Нарын таза тоо балы',
        price: 290,
        unitEn: 'kg',
        unitRu: 'кг',
        unitKg: 'кг',
        category: 'Honey',
        image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=300',
        rating: 5.0,
        marketId: 'ortosai',
        descriptionEn: 'Collected at 2500m altitude in At-Bashy pastures. 100% natural.',
        descriptionRu: 'Настоящий целебный мед с джайлоо Ат-Башы. Дикие лечебные травы.',
        descriptionKg: 'Ат-Башы жайлоосунан чогултулган табигый дарылык балы.',
        sellerName: 'эже Гульмира',
        sellerPhone: '+996 (555) 44-33-22',
        isLalafo: true,
        views: 204,
      }
    ];
  });

  // Selected market filter on map
  const [selectedMarketId, setSelectedMarketId] = useState<string | null>(null);

  // Active product details modal
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  // Shopping Cart state
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'shipping' | 'success'>('cart');
  
  // Checkout Shipping Form
  const [deliveryType, setDeliveryType] = useState<'yandex_cargo' | 'glovo_fast' | 'bazzone_courier'>('bazzone_courier');
  const [shippingAddress, setShippingAddress] = useState('г. Бишкек, 7-й микрорайон, д. 24, кв. 12');
  const [promocodeUsed, setPromocodeUsed] = useState('');

  // Wallet and MBank State
  const [wallet, setWallet] = useState<WalletState>({
    balance: 3500, // Default virtual soms
    cardNumber: '9417 **** **** 2026',
    cardHolder: 'ABDULLAH MYRZASHEV',
    expiryDate: '12/29',
    transactions: [
      {
        id: 't_init',
        type: 'deposit',
        amount: 3500,
        descriptionEn: 'Welcome balance MBank link',
        descriptionRu: 'Стартовый баланс при привязке карты МБанк',
        descriptionKg: 'МБанк картасын кошуудагы баштапкы баланс',
        date: '04.07.2026 12:00',
      }
    ]
  });

  // Promocode alerts
  const [promoCodeSuccess, setPromoCodeSuccess] = useState<string | null>(null);
  const [promoCodeError, setPromoCodeError] = useState<string | null>(null);

  // Subscription Premium state
  const [isVip, setIsVip] = useState(false);

  // Orders State
  const [orders, setOrders] = useState<Order[]>([]);

  // Elegant Toast and Confirmation dialog states
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);

  // Notifications State
  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: 'n1',
      titleEn: '⚡ Welcome discount active!',
      titleRu: '⚡ Приветственный бонус активен!',
      titleKg: '⚡ Баштапкы бонус активдүү!',
      bodyEn: 'Use promo code BISHKEK2026 to add 500 KGS to your Bazzone Wallet!',
      bodyRu: 'Примените промокод BISHKEK2026 и получите 500 сомов на счет!',
      bodyKg: 'BISHKEK2026 промокодун жазып, капчыгыңызга 500 сом алыңыз!',
      time: '10 mins ago',
      read: false,
    },
    {
      id: 'n2',
      titleEn: '🍒 Osh Bazaar active streaming',
      titleRu: '🍒 Прямой эфир с Ошского базара!',
      titleKg: '🍒 Ош базарынан түз эфир башталды!',
      bodyEn: 'Seller Islam shows fresh arrivals of Southern vegetables.',
      bodyRu: 'Продавец Ислам показывает свежий завоз южных помидоров прямо сейчас.',
      bodyKg: 'Ислам аке жаңы түштүк жашылчаларын түз эфирде көрсөтүүдө.',
      time: '2 hours ago',
      read: false,
    }
  ]);
  const [showNotificationPanel, setShowNotificationPanel] = useState(false);

  // Float support chats with direct administrator ("чат поддержка с администратором")
  const [showAdminChat, setShowAdminChat] = useState(false);
  const [adminMessages, setAdminMessages] = useState<SupportMessage[]>([
    {
      id: 'a1',
      sender: 'admin',
      text: 'Здравствуйте! Я администратор Bazzone Market. Чем могу помочь вам по доставке продуктов или оплате через МБанк?',
      timestamp: new Date().toLocaleTimeString().slice(0, 5),
    }
  ]);
  const [adminInput, setAdminInput] = useState('');
  const [isAdminTyping, setIsAdminTyping] = useState(false);

  // Floating AI Assistant Sheet toggles
  const [showAiSheet, setShowAiSheet] = useState(false);

  // MONETIZATION & AD ENGINE STATE
  const [adBalance, setAdBalance] = useState(1450); // Soms earned from ad clicks and views
  const [adClicksCount, setAdClicksCount] = useState(58);
  const [showAdNetworkModal, setShowAdNetworkModal] = useState(false);
  const [activeAdIndex, setActiveAdIndex] = useState(0);
  const [userCreatedAds, setUserCreatedAds] = useState<any[]>([]);
  const [adCreationTitle, setAdCreationTitle] = useState('');
  const [adCreationDesc, setAdCreationDesc] = useState('');
  const [adCreationUrl, setAdCreationUrl] = useState('');

  const sponsoredAdsList = [
    {
      id: 'sp1',
      titleRu: '⚡ МБанк Premium — Покупай на рынках Бишкека с кешбэком до 20%!',
      titleEn: '⚡ MBank Premium — Shop Bishkek markets with up to 20% cashback!',
      titleKg: '⚡ МБанк Premium — Бишкек базарларында 20% чейин кешбэк менен соода кыл!',
      company: 'ОАО "Коммерческий банк КЫРГЫЗСТАН"',
      payPerClick: 25,
      image: 'https://images.unsplash.com/photo-1601598851547-4302969d0614?auto=format&fit=crop&q=80&w=400',
      descriptionRu: 'Привяжите карту МБанк в приложении Bazzone и платите в один клик. Получайте моментальный кешбэк в сомах за овощи, фрукты и молочные товары на Ошском и Аламединском рынках.',
      descriptionEn: 'Link your MBank card to Bazzone and pay in one click. Enjoy instant cashback in Soms for organic food, vegetables and meats at local bazaars.',
      link: 'https://mbank.kg',
      badge: 'ПАРТНЕР BAZZONE'
    },
    {
      id: 'sp2',
      titleRu: '🥤 Легендарные напитки «ШОРО» — Сила богатырей на Ошском базаре!',
      titleEn: '🥤 Legendary SHORO drinks — Pure mountain power at local bazaars!',
      titleKg: '🥤 Легендарлуу «ШОРО» суусундуктары — Базарлардын көркү!',
      company: 'ЗАО "Кока-Кола / Шоро Компаниясы"',
      payPerClick: 35,
      image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=400',
      descriptionRu: 'Попробуйте холодный Максым Шоро, Чалап или Бозо у официальных продавцов в национальных костюмах на Ошском и Орто-Сайском рынках! Натуральный вкус из отборных злаков.',
      descriptionEn: 'Try cold Maxim Shoro, Chalap or Bozo at local markets! 100% natural fermented grain beverages loved by generations across Kyrgyzstan.',
      link: 'https://shoro.kg',
      badge: 'НАЦИОНАЛЬНЫЙ БРЕНД'
    },
    {
      id: 'sp3',
      titleRu: '📱 MEGA (Альфа-Телеком) — Безлимитный 5G интернет на всех рынках!',
      titleEn: '📱 MEGA Telecom — Unlimited 5G speed across all Bishkek markets!',
      titleKg: '📱 MEGA — Бардык Бишкек базарларында чексиз 5G интернет!',
      company: 'ЗАО "Альфа Телеком"',
      payPerClick: 30,
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400',
      descriptionRu: 'Специальный тариф «Базарный Безлимит» для торговцев и покупателей Ошского базара. Делитесь фото, записывайте Reels и ведите прямые эфиры без зависаний!',
      descriptionEn: 'Special tariff "Bazaar Unlimited" for sellers and buyers. Stream live videos, upload reels and sell vegetables without high data fees.',
      link: 'https://megacom.kg',
      badge: 'СВЯЗЬ БЕЗЛИМИТ'
    },
    {
      id: 'sp4',
      titleRu: '🚖 Яндекс Go Доставка — Курьеры заберут ваши покупки за 5 минут!',
      titleEn: '🚖 Yandex Go Delivery — Fast couriers will collect your bags in 5 mins!',
      titleKg: '🚖 Яндекс Go Жеткирүү — Сатып алган каймак, балды 5 мүнөттө алып кетет!',
      company: 'Yandex Technologies LLC KG',
      payPerClick: 20,
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400',
      descriptionRu: 'Накупили тяжелых арбузов и мешок картошки? Вызовите грузовой или пеший тариф Яндекс Go прямо со входа Аламединского рынка по специальной скидке Bazzone.',
      descriptionEn: 'Bought too many melons or potatoes? Summon Yandex Go Cargo taxi directly to the gate of Osh Bazaar at a heavy discount from Bazzone.',
      link: 'https://yandex.kg/go',
      badge: 'БЫСТРАЯ СЛУЖБА'
    }
  ];

  const allActiveAds = [...sponsoredAdsList, ...userCreatedAds];

  // Rotate sponsored ads automatically
  useEffect(() => {
    const adTimer = setInterval(() => {
      setActiveAdIndex((prev) => (prev + 1) % allActiveAds.length);
    }, 6000);
    return () => clearInterval(adTimer);
  }, [allActiveAds.length]);

  // Handle clicking on an advertisement
  const handleAdClick = (ad: any) => {
    // Increase views/clicks and balance to make money!
    setAdClicksCount((prev) => prev + 1);
    setAdBalance((prev) => prev + ad.payPerClick);
    
    // Add transaction to wallet to show it is a REAL monetization engine
    setWallet((prev) => ({
      ...prev,
      balance: prev.balance + ad.payPerClick,
      transactions: [
        {
          id: `ad_payout_${Date.now()}`,
          type: 'deposit',
          amount: ad.payPerClick,
          descriptionEn: `Ad Revenue payout (${ad.company || 'Sponsor'})`,
          descriptionRu: `Доход от рекламы (${ad.company || 'Спонсор'})`,
          descriptionKg: `Жарнамадан түшкөн киреше (${ad.company || 'Спонсор'})`,
          date: new Date().toLocaleString(),
        },
        ...prev.transactions
      ]
    }));

    setToastMessage(
      language === 'ru' 
        ? `🎉 Клик засчитан! Вы заработали +${ad.payPerClick} сом на свой МБанк баланс!`
        : `🎉 Ad Click recorded! You earned +${ad.payPerClick} Soms to your MBank Wallet!`
    );

    // Open target website simulated in new tab / alert
    window.open(ad.link, '_blank');
  };

  // Create custom ad
  const handleCreateCustomAd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adCreationTitle || !adCreationDesc) {
      setToastMessage(language === 'ru' ? 'Заполните все поля!' : 'Fill all fields!');
      return;
    }

    if (wallet.balance < 500) {
      setToastMessage(language === 'ru' ? 'Недостаточно средств в кошельке (нужно 500 сом)' : 'Insufficient balance (500 KGS required)');
      return;
    }

    // Deduct money from wallet
    setWallet((prev) => ({
      ...prev,
      balance: prev.balance - 500,
      transactions: [
        {
          id: `ad_payment_${Date.now()}`,
          type: 'withdrawal',
          amount: 500,
          descriptionEn: 'Paid for advertisement slot on Bazzone Board',
          descriptionRu: 'Оплата за рекламное место на доске Bazzone',
          descriptionKg: 'Bazzone тактасындагы жарнамалык орун үчүн төлөм',
          date: new Date().toLocaleString(),
        },
        ...prev.transactions
      ]
    }));

    const newAd = {
      id: `user_ad_${Date.now()}`,
      titleRu: `📢 ${adCreationTitle}`,
      titleEn: `📢 ${adCreationTitle}`,
      titleKg: `📢 ${adCreationTitle}`,
      company: language === 'ru' ? 'Ваш Товар' : 'My Product',
      payPerClick: 15,
      image: adCreationUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400',
      descriptionRu: adCreationDesc,
      descriptionEn: adCreationDesc,
      link: '#classifieds',
      badge: 'РЕКЛАМА ПОЛЬЗОВАТЕЛЯ'
    };

    setUserCreatedAds((prev) => [newAd, ...prev]);
    setAdCreationTitle('');
    setAdCreationDesc('');
    setAdCreationUrl('');
    setToastMessage(language === 'ru' ? '🎉 Ваша реклама запущена в ротацию!' : '🎉 Your ad is now live in rotation!');
  };

  // Flashing ad banner index
  const [bannerIndex, setBannerIndex] = useState(0);
  const [autoOpenAdModal, setAutoOpenAdModal] = useState(false);
  const [activeVideoReel, setActiveVideoReel] = useState<any | null>(null);

  const promoBanners = [
    {
      titleEn: '🍉 Batken Sweet Watermelons - Fresh Arrival!',
      titleRu: '🍉 Спелые Баткенские Арбузы - Свежий завоз!',
      titleKg: '🍉 Баткен ширелүү дарбыздары келди!',
      badge: 'МЕГА АКЦИЯ',
      descEn: 'Directly from farm fields to your door via Glovo in 20 minutes.',
      descRu: 'Прямо с бахчи на ваш стол через Glovo за 20 минут.',
      descKg: 'Glovo аркылуу 20 мүнөттө түз эле талаадан үйүңүзгө.',
      img: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600',
      color: 'from-emerald-600 to-green-500',
    },
    {
      titleEn: '💳 MBank Cashbacks up to 5%',
      titleRu: '💳 МБанк Кешбэк до 5% на все овощи!',
      titleKg: '💳 МБанк Кешбэк 5% жашылчаларга!',
      badge: 'КЕШБЭК 5%',
      descEn: 'Pay via Bazzone Wallet & link your MBank card for instant cashbacks.',
      descRu: 'Платите кошельком Bazzone, привязав МБанк, и забирайте реальный кешбэк.',
      descKg: 'Bazzone капчыгы менен МБанкка туташып төлөңүз да, кешбэк алыңыз.',
      img: 'https://images.unsplash.com/photo-1601598851547-4302969d0614?auto=format&fit=crop&q=80&w=600',
      color: 'from-cyan-700 to-blue-600',
    },
    {
      titleEn: '📦 Free Cargo Taxi Delivery for VIP',
      titleRu: '📦 Бесплатное грузовое такси Яндекс для VIP!',
      titleKg: '📦 Акысыз Яндекс Жүк таксиси VIP үчүн!',
      badge: 'VIP БОНУС',
      descEn: 'Subscribe to Bazzone VIP Premium and get unlimited free deliveries.',
      descRu: 'Подпишитесь на VIP Премиум и заказывайте любые объемы бесплатно.',
      descKg: 'VIP Премиумга жазылыңыз жана каалаган жүктү акысыз жеткириңиз.',
      img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600',
      color: 'from-amber-500 to-orange-500',
    }
  ];

  // Rotate promo banners with eye-catching blinking timers
  useEffect(() => {
    const timer = setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % promoBanners.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Wallpaper and Theme CSS injection
  const getWallpaperClass = () => {
    switch (wallpaper) {
      case 'fresh-green':
        return 'bg-gradient-to-tr from-emerald-50/40 via-white to-green-50/30';
      case 'sunny-yellow':
        return 'bg-gradient-to-tr from-amber-50/40 via-white to-orange-50/20';
      case 'minimal-grey':
        return 'bg-[#F1F5F9]';
      case 'warm-sunset':
        return 'bg-gradient-to-tr from-orange-50/50 via-rose-50/20 to-amber-50/40';
      default:
        return 'bg-gray-50';
    }
  };

  const getThemeClass = () => {
    switch (theme) {
      case 'dark':
        return 'dark bg-gray-900 text-gray-100';
      case 'soft-warm':
        return 'theme-warm bg-orange-50/25';
      default:
        return 'theme-emerald';
    }
  };

  // --- Promocode application ---
  const handleApplyPromoCode = (code: string) => {
    const cleanCode = code.toUpperCase();
    if (cleanCode === 'BISHKEK2026') {
      if (promocodeUsed === 'BISHKEK2026') {
        setPromoCodeError(language === 'ru' ? 'Вы уже использовали этот промокод!' : 'Promo code already used!');
        return;
      }
      setWallet((prev) => ({
        ...prev,
        balance: prev.balance + 500,
        transactions: [
          ...prev.transactions,
          {
            id: 'promo_' + Math.random(),
            type: 'deposit',
            amount: 500,
            descriptionEn: 'Promo code BISHKEK2026 bonus credits',
            descriptionRu: 'Бонусные 500 сомов по промокоду BISHKEK2026',
            descriptionKg: 'BISHKEK2026 промокоду боюнча 500 сом бонус',
            date: new Date().toLocaleString(),
          }
        ]
      }));
      setPromocodeUsed('BISHKEK2026');
      setPromoCodeSuccess(language === 'ru' ? 'Промокод успешно применен! Начислено +500 сом.' : 'Success! Added +500 KGS.');
      setPromoCodeError(null);

      // Notify
      addNotification(
        '💰 Начисление бонуса',
        'Счет успешно пополнен на 500 сомов по промокоду BISHKEK2026!',
        'Капчыгыңызга BISHKEK2026 промокоду менен 500 сом кошулду!'
      );
    } else {
      setPromoCodeError(language === 'ru' ? 'Неверный промокод!' : 'Invalid promo code!');
      setPromoCodeSuccess(null);
    }
  };

  // --- Wallet Quick Deposit ---
  const handleDeposit = (amount: number) => {
    setWallet((prev) => ({
      ...prev,
      balance: prev.balance + amount,
      transactions: [
        ...prev.transactions,
        {
          id: 'dep_' + Math.random(),
          type: 'deposit',
          amount,
          descriptionEn: 'Balance top-up via MBank online',
          descriptionRu: 'Пополнение счета через МБанк Онлайн',
          descriptionKg: 'МБанк Онлайн аркылуу капчыкты толтуруу',
          date: new Date().toLocaleString(),
        }
      ]
    }));

    addNotification(
      '💳 Пополнение кошелька',
      `Счет пополнен на ${amount} сом через карту МБанк.`,
      `Капчык МБанк аркылуу ${amount} сомго толтурулду.`
    );
  };

  // --- Support Notification builder ---
  const addNotification = (titleEnRu: string, bodyRu: string, bodyKg: string) => {
    const newNotif: AppNotification = {
      id: Math.random().toString(),
      titleEn: titleEnRu,
      titleRu: titleEnRu,
      titleKg: titleEnRu,
      bodyEn: bodyRu,
      bodyRu: bodyRu,
      bodyKg: bodyKg,
      time: 'Just now',
      read: false
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  // --- Add Lalafо Classified Ad ---
  const handleAddAd = (newAd: Omit<Product, 'id' | 'rating' | 'views'>) => {
    const createdAd: Product = {
      ...newAd,
      id: 'ad_' + Math.random(),
      rating: 4.8,
      views: 12,
    };
    setAds((prev) => [createdAd, ...prev]);

    // Send visual notification
    addNotification(
      '📢 Объявление опубликовано',
      `Ваше объявление "${createdAd.nameRu}" успешно опубликовано в разделе Лалафо!`,
      `Сиздин "${createdAd.nameKg}" жарнамаңыз Лалафо бөлүмүнө кошулду!`
    );
  };

  // --- Cart operations ---
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateCartQty = (productId: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  // --- Checkout simulation ---
  const getDeliveryFee = () => {
    if (isVip) return 0; // free for VIPs
    switch (deliveryType) {
      case 'yandex_cargo':
        return 300;
      case 'glovo_fast':
        return 150;
      default:
        return 80;
    }
  };

  const handleCheckout = () => {
    const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const fee = getDeliveryFee();
    const grandTotal = subtotal + fee;

    if (wallet.balance < grandTotal) {
      setToastMessage(language === 'ru' ? 'Недостаточно средств в кошельке Bazzone / MBank!' : 'Insufficient balance in Bazzone Wallet!');
      return;
    }

    // Deduct balance
    setWallet((prev) => ({
      ...prev,
      balance: prev.balance - grandTotal,
      transactions: [
        ...prev.transactions,
        {
          id: 'pay_' + Math.random(),
          type: 'payment',
          amount: grandTotal,
          descriptionEn: `Market Purchase: ${cart[0].product.nameEn} etc.`,
          descriptionRu: `Оплата заказа в Маркете: ${cart[0].product.nameRu}`,
          descriptionKg: `Маркетте заказ үчүн төлөм: ${cart[0].product.nameKg}`,
          date: new Date().toLocaleString(),
        }
      ]
    }));

    // Register Order in history
    const newOrder: Order = {
      id: 'BZN-' + Math.floor(Math.random() * 90000 + 10000),
      items: cart.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
        price: item.product.price,
        nameEn: item.product.nameEn,
        nameRu: item.product.nameRu,
        nameKg: item.product.nameKg,
      })),
      total: subtotal,
      type: 'market_grocery',
      status: 'processing',
      address: shippingAddress,
      deliveryFee: fee,
      deliveryType:
        deliveryType === 'yandex_cargo'
          ? 'Яндекс Грузовое такси'
          : deliveryType === 'glovo_fast'
          ? 'Glovo Экспресс'
          : 'Собственный курьер Bazzone',
      date: new Date().toLocaleDateString(),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCheckoutStep('success');
    setCart([]); // Clear cart

    // Add notification
    addNotification(
      '📦 Заказ оформлен',
      `Заказ ${newOrder.id} принят на сумму ${grandTotal} сом. Курьер уже собирает продукты!`,
      `Сиздин ${newOrder.id} заказыңыз кабыл алынды. Курьер базардан азыктарды чогултууда!`
    );
  };

  // --- Admin Chat Simulator message ---
  const handleSendAdminMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminInput.trim()) return;

    const userMsg: SupportMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text: adminInput,
      timestamp: new Date().toLocaleTimeString().slice(0, 5),
    };

    setAdminMessages((prev) => [...prev, userMsg]);
    setAdminInput('');
    setIsAdminTyping(true);

    // Trigger realistic simulated response
    setTimeout(() => {
      const adminAnswers = [
        'Ваш заказ собирается на Ошском рынке. Яндекс курьер выедет в течение 10 минут!',
        'Здравствуйте! Деньги зачислены через МБанк успешно, чек сохранен в Личном Кабинете.',
        'Спасибо за обращение! Если у вас возникли трудности с подачей объявления, проверьте заполнение всех полей.',
        'Приветствуем! Мы доставляем по всему Бишкеку и в пригородные села (Кок-Жар, Лебединовка, Чон-Арык).',
      ];
      const randomReply = adminAnswers[Math.floor(Math.random() * adminAnswers.length)];

      setAdminMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: 'admin',
          text: randomReply,
          timestamp: new Date().toLocaleTimeString().slice(0, 5),
        }
      ]);
      setIsAdminTyping(false);
    }, 2000);
  };

  // --- Delete Account simulator ---
  const handleDeleteAccount = () => {
    setShowConfirmModal(true);
  };

  const filteredProducts = products.filter((p) => {
    if (!selectedMarketId) return true;
    return p.marketId === selectedMarketId;
  });

  return (
    <div className={`min-h-screen pb-12 font-sans transition-all duration-300 ${getWallpaperClass()} ${getThemeClass()}`}>
      
      {/* HEADER SECTION */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          
          {/* Logo and Slogan */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-200/80">
              <span className="text-white font-black text-xl font-sans tracking-tight">B</span>
            </div>
            <div>
              <h1 className="font-black text-base tracking-tight text-slate-800 flex items-center gap-1.5">
                BAZZONE <span className="text-[10px] bg-green-50 text-green-700 font-extrabold px-1.5 py-0.5 rounded-lg uppercase tracking-wider">Маркет</span>
              </h1>
              <p className="text-[10px] text-slate-400 font-medium">
                {language === 'ru' ? 'Все рынки Бишкека в одном месте' : 'All Bishkek markets on one map'}
              </p>
            </div>
          </div>

          {/* Header Controls */}
          <div className="flex items-center gap-3">
            
            {/* VIP badge */}
            {isVip && (
              <span className="bg-gradient-to-r from-amber-400 to-amber-500 text-gray-900 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 animate-bounce">
                <Sparkles className="w-3.5 h-3.5 fill-gray-900" /> VIP
              </span>
            )}

            {/* Language Selector */}
            <div className="hidden sm:flex bg-slate-100/80 p-1 rounded-xl border border-slate-200/50 text-[10px] font-bold">
              <button
                onClick={() => setLanguage('ru')}
                className={`px-3 py-1 rounded-lg transition-all duration-200 ${language === 'ru' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
              >
                RU
              </button>
              <button
                onClick={() => setLanguage('kg')}
                className={`px-3 py-1 rounded-lg transition-all duration-200 ${language === 'kg' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
              >
                KG
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-lg transition-all duration-200 ${language === 'en' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
              >
                EN
              </button>
            </div>

            {/* AI Spark trigger */}
            <button
              onClick={() => setShowAiSheet(true)}
              className="bg-slate-900 hover:bg-slate-950 text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm hover:shadow-md transition-all active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-green-400" />
              <span>Bazzone AI</span>
            </button>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotificationPanel(!showNotificationPanel)}
                className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors"
              >
                <Bell className="w-4.5 h-4.5" />
                {notifications.some((n) => !n.read) && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-ping" />
                )}
              </button>

              {/* Slide Down notifications list */}
              {showNotificationPanel && (
                <div className="absolute right-0 mt-2 bg-white rounded-xl border border-gray-100 shadow-xl p-3 w-72 z-50 text-xs animate-fadeIn space-y-2.5">
                  <div className="flex items-center justify-between border-b border-gray-50 pb-1.5">
                    <h4 className="font-bold text-gray-800">
                      {language === 'ru' ? 'Уведомления' : 'Notifications'}
                    </h4>
                    <button
                      onClick={() => {
                        setNotifications(notifications.map(n => ({ ...n, read: true })));
                        setShowNotificationPanel(false);
                      }}
                      className="text-[9px] text-emerald-600 font-bold hover:underline"
                    >
                      {language === 'ru' ? 'Прочесть все' : 'Mark all read'}
                    </button>
                  </div>
                  <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                    {notifications.map((n) => (
                      <div key={n.id} className="p-2 rounded-lg bg-gray-50 border border-gray-100/60">
                        <strong className="block text-[11px] text-emerald-800">
                          {language === 'ru' ? n.titleRu : language === 'kg' ? n.titleKg : n.titleEn}
                        </strong>
                        <p className="text-[10px] text-gray-500 leading-relaxed mt-0.5">
                          {language === 'ru' ? n.bodyRu : language === 'kg' ? n.bodyKg : n.bodyEn}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Basket Cart icon */}
            <button
              onClick={() => {
                setCheckoutStep('cart');
                setShowCartDrawer(true);
              }}
              className="relative bg-green-50 hover:bg-green-100/80 p-2.5 rounded-xl text-green-700 border border-green-100/50 transition-all active:scale-95"
            >
              <CartIcon className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white font-mono text-[9px] font-bold rounded-full h-4.5 w-4.5 flex items-center justify-center animate-bounce">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>

          </div>
        </div>
      </header>

      {/* FLASHING / ADVERTISEMENT EYE-CATCHING WINDOWS */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-4">
        <div className="relative h-44 bg-slate-900 rounded-3xl overflow-hidden shadow-xl border border-slate-800/20 group">
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent z-10 p-6 md:p-8 flex flex-col justify-center">
            <span className="text-green-400 text-[10px] font-black uppercase tracking-widest mb-1 animate-pulse">
              ★ {promoBanners[bannerIndex].badge}
            </span>
            <h2 className="text-base sm:text-lg md:text-xl font-extrabold text-white mb-2 leading-tight">
              {language === 'ru'
                ? promoBanners[bannerIndex].titleRu
                : language === 'kg'
                ? promoBanners[bannerIndex].titleKg
                : promoBanners[bannerIndex].titleEn}
            </h2>
            <p className="text-[11px] text-slate-300 max-w-md hidden sm:block mb-3.5 leading-relaxed">
              {language === 'ru'
                ? promoBanners[bannerIndex].descRu
                : language === 'kg'
                ? promoBanners[bannerIndex].descKg
                : promoBanners[bannerIndex].descEn}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setActiveTab('wallet')}
                className="bg-white text-slate-950 px-5 py-2 rounded-full font-bold text-xs hover:bg-slate-100 transition-all transform active:scale-95 shadow-lg"
              >
                {language === 'ru' ? 'Получить бонус!' : 'Claim Offer!'}
              </button>
              <button
                onClick={() => setActiveTab('media')}
                className="text-white border border-white/20 px-5 py-2 rounded-full text-xs backdrop-blur-md hover:bg-white/10 transition-all"
              >
                {language === 'ru' ? 'Смотреть Эфир' : 'Watch Live'}
              </button>
            </div>
          </div>
          <img
            src={promoBanners[bannerIndex].img}
            alt="Promotion Banner background"
            className="absolute inset-0 w-full h-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* NAVIGATION TABS SELECTOR */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 mt-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-2 flex gap-1.5 overflow-x-auto shadow-sm">
          {[
            { id: 'market', name: language === 'ru' ? '🥦 Маркет' : 'Market', icon: Store },
            { id: 'classifieds', name: language === 'ru' ? '📢 Объявления' : 'Classifieds', icon: Megaphone },
            { id: 'map', name: language === 'ru' ? '🗺️ Карта рынков' : 'Markets Map', icon: MapPin },
            { id: 'media', name: language === 'ru' ? '🎥 Эфиры и Reels' : 'Live & Reels', icon: Video },
            { id: 'wallet', name: language === 'ru' ? '💳 Кошелек МБанк' : 'MBank Wallet', icon: Wallet },
            { id: 'cabinet', name: language === 'ru' ? '👤 Личный кабинет' : 'Cabinet', icon: User },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-2 px-4 font-semibold text-xs rounded-xl flex items-center gap-1.5 transition-all duration-200 whitespace-nowrap focus:outline-none border ${
                  activeTab === tab.id
                    ? 'bg-green-50 text-green-700 border-green-200/50 shadow-xs'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border-transparent'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* CORE PAGES ROUTER */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 mt-6">
        
        {/* MARKET SHOP VIEW */}
        {activeTab === 'market' && (
          <div className="space-y-6">

            {/* STORIES ROW (ROUND PILLS) */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-4 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">
                  🎥 {language === 'ru' ? 'Активные Эфиры и Видеообзоры (Reels):' : 'Live Stories & Reels:'}
                </span>
                <button 
                  onClick={() => setActiveTab('media')}
                  className="text-[10px] text-green-600 font-bold hover:underline flex items-center gap-0.5"
                >
                  {language === 'ru' ? 'Смотреть все' : 'View All'} →
                </button>
              </div>

              {/* Horizontal Scroll of Circular Round Story Pills */}
              <div className="flex gap-4 overflow-x-auto pb-1 scrollbar-hide">
                {/* Custom round pill for self video creation/upload */}
                <button
                  onClick={() => {
                    setActiveTab('classifieds');
                    setAutoOpenAdModal(true);
                  }}
                  className="flex flex-col items-center space-y-1.5 flex-shrink-0 cursor-pointer group"
                >
                  <div className="relative w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 group-hover:bg-green-50 group-hover:border-green-300 transition-all duration-300">
                    <Plus className="w-5 h-5 text-slate-500 group-hover:text-green-600 group-hover:scale-110 transition-transform" />
                    <span className="absolute -bottom-0.5 -right-0.5 bg-green-500 text-white rounded-full p-0.5 border-2 border-white shadow-sm">
                      <PlusCircle className="w-2.5 h-2.5" />
                    </span>
                  </div>
                  <span className="text-[9px] font-extrabold text-slate-500 group-hover:text-green-700 transition-colors">
                    {language === 'ru' ? 'Создать' : 'Create'}
                  </span>
                </button>

                {/* Simulated live / reel stories as circular round pills */}
                {[
                  {
                    id: 'r1',
                    name: 'Дынный Король',
                    avatar: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=150',
                    type: 'reel',
                    title: 'Выбрать дыню',
                  },
                  {
                    id: 's1',
                    name: 'Ислам аке',
                    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
                    type: 'live',
                    title: 'Ошский Базар',
                  },
                  {
                    id: 'r2',
                    name: 'Кочкор Сут',
                    avatar: 'https://images.unsplash.com/photo-1528750951167-53d473b03b99?auto=format&fit=crop&q=80&w=150',
                    type: 'reel',
                    title: 'Густой Каймак',
                  },
                  {
                    id: 's2',
                    name: 'эже Салтанат',
                    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
                    type: 'live',
                    title: 'Орто-Сай',
                  },
                  {
                    id: 'r3',
                    name: 'Алтын Аары',
                    avatar: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=150',
                    type: 'reel',
                    title: 'Мед Ат-Баши',
                  }
                ].map((story) => (
                  <button
                    key={story.id}
                    onClick={() => {
                      if (story.type === 'reel') {
                        setActiveVideoReel({
                          id: story.id,
                          title: story.title,
                          sellerName: story.name,
                          thumbnail: story.avatar,
                          views: story.id === 'r1' ? 12400 : story.id === 'r2' ? 45200 : 18900,
                        });
                      } else {
                        setActiveTab('media');
                      }
                    }}
                    className="flex flex-col items-center space-y-1 flex-shrink-0 cursor-pointer group"
                  >
                    <div className={`p-0.5 rounded-full border-2 ${
                      story.type === 'live' 
                        ? 'border-red-500 animate-pulse bg-gradient-to-tr from-red-500 to-amber-500' 
                        : 'border-emerald-500 bg-gradient-to-tr from-emerald-500 to-teal-400'
                    } transition-transform group-hover:scale-105 duration-200 shadow-xs`}>
                      <img
                        src={story.avatar}
                        alt={story.name}
                        className="w-11 h-11 rounded-full object-cover border-2 border-white"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="text-center">
                      <span className="text-[10px] font-bold text-slate-700 block truncate w-14 leading-none">
                        {story.name}
                      </span>
                      <span className={`text-[7px] font-black uppercase tracking-widest leading-none ${story.type === 'live' ? 'text-red-500' : 'text-emerald-500'}`}>
                        {story.type === 'live' ? 'live' : 'reel'}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* FEATURED MAIN PAGE VIDEO REEL CAROUSEL */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <h3 className="font-extrabold text-sm text-slate-800 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    {language === 'ru' ? 'Популярные видеообзоры продуктов (Reels)' : 'Product Video Reviews (Reels)'}
                  </h3>
                  <p className="text-[10px] text-slate-400">
                    {language === 'ru' ? 'Короткие видео от продавцов с Ошского и Орто-Сайского рынков' : 'Short product reels by sellers in Bishkek'}
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('media')}
                  className="text-xs text-green-600 font-extrabold hover:underline"
                >
                  {language === 'ru' ? 'Все Reels' : 'All Reels'} →
                </button>
              </div>

              {/* Grid of featured reels */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    id: 'r1',
                    thumbnail: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=300',
                    titleEn: 'Choosing the sweetest melons in Kyrgyzstan!',
                    titleRu: 'Как правильно выбрать спелую дыню на Ошском?',
                    titleKg: 'Ош базарынан таттуу коонду кантип тандаса болот?',
                    sellerName: 'Дынный Король',
                    views: 12400,
                  },
                  {
                    id: 'r2',
                    thumbnail: 'https://images.unsplash.com/photo-1528750951167-53d473b03b99?auto=format&fit=crop&q=80&w=300',
                    titleEn: 'How we make authentic mountain Kaymak cream',
                    titleRu: 'Процесс приготовления густого домашнего каймака',
                    titleKg: 'Калың үйдүн каймагын жасоо процесси',
                    sellerName: 'Кочкор Сут',
                    views: 45200,
                  },
                  {
                    id: 'r3',
                    thumbnail: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=300',
                    titleEn: 'Testing white At-Bashy honey purity!',
                    titleRu: 'Проверка чистоты белого эспарцетового меда Ат-Баши',
                    titleKg: 'Ат-Башынын ак эспарцет балынын тазалыгын текшерүү',
                    sellerName: 'Алтын Аары',
                    views: 18900,
                  }
                ].map((reel) => (
                  <div
                    key={reel.id}
                    onClick={() => setActiveVideoReel({
                      id: reel.id,
                      title: language === 'ru' ? reel.titleRu : language === 'kg' ? reel.titleKg : reel.titleEn,
                      sellerName: reel.sellerName,
                      thumbnail: reel.thumbnail,
                      views: reel.views,
                    })}
                    className="group bg-slate-950 rounded-2xl overflow-hidden relative h-[180px] shadow-md border border-slate-200/10 cursor-pointer flex flex-col justify-between p-4 text-white"
                  >
                    <div className="absolute inset-0">
                      <img
                        src={reel.thumbnail}
                        alt={reel.titleRu}
                        className="w-full h-full object-cover filter brightness-[0.75] group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Views Badge */}
                    <span className="relative z-10 text-[8px] bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-md font-bold self-start flex items-center gap-0.5">
                      <Eye className="w-2.5 h-2.5 text-amber-400" />
                      {reel.views.toLocaleString()}
                    </span>

                    {/* Central tiny play bubble */}
                    <div className="relative z-10 self-center bg-white/20 backdrop-blur-md p-2 rounded-full border border-white/20 group-hover:scale-110 transition-transform duration-300">
                      <Play className="w-5 h-5 text-white fill-white" />
                    </div>

                    {/* Bottom Details */}
                    <div className="relative z-10 space-y-0.5 bg-gradient-to-t from-slate-950 p-2 rounded-lg border border-white/5">
                      <span className="text-[8px] text-amber-300 font-extrabold block">
                        @{reel.sellerName}
                      </span>
                      <h4 className="font-bold text-[10px] leading-tight line-clamp-1">
                        {language === 'ru' ? reel.titleRu : language === 'kg' ? reel.titleKg : reel.titleEn}
                      </h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* MONETIZED SPONSOR AD BANNER & REAL-TIME REVENUE STATISTICS */}
            {allActiveAds.length > 0 && (
              (() => {
                const currentAd = allActiveAds[activeAdIndex % allActiveAds.length] || sponsoredAdsList[0];
                return (
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-orange-200/80 rounded-3xl p-5 shadow-sm relative overflow-hidden animate-scaleUp">
                    {/* Glowing background highlights */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-orange-400/10 rounded-full blur-2xl pointer-events-none"></div>
                    
                    <div className="flex flex-col md:flex-row items-center justify-between gap-5 relative z-10">
                      {/* Left: Interactive ad space with click action */}
                      <div className="flex-1 flex flex-col sm:flex-row items-center gap-4 w-full">
                        <div className="relative w-full sm:w-36 h-24 bg-slate-900 rounded-2xl overflow-hidden shadow-md flex-shrink-0">
                          <img
                            src={currentAd.image}
                            alt={currentAd.titleRu}
                            className="w-full h-full object-cover brightness-[0.9] hover:scale-105 transition-transform duration-300"
                            referrerPolicy="no-referrer"
                          />
                          <span className="absolute top-1.5 left-1.5 bg-amber-500 text-white text-[7px] font-black tracking-wider px-1.5 py-0.5 rounded-md uppercase">
                            {currentAd.badge || 'AD SPONSOR'}
                          </span>
                        </div>
                        
                        <div className="space-y-1.5 text-center sm:text-left min-w-0">
                          <div className="inline-flex items-center gap-1.5 bg-orange-500/15 text-orange-700 text-[8px] font-extrabold uppercase px-2 py-0.5 rounded-md">
                            <span className="w-1 h-1 bg-orange-500 rounded-full animate-ping"></span>
                            {language === 'ru' ? 'Активный Спонсорский Баннер' : 'Active Sponsored Slot'}
                          </div>
                          
                          <h4 className="font-extrabold text-xs sm:text-sm text-slate-800 tracking-tight leading-snug line-clamp-1">
                            {language === 'ru' ? currentAd.titleRu : language === 'kg' ? currentAd.titleKg : currentAd.titleEn}
                          </h4>
                          
                          <p className="text-[10px] text-slate-500 leading-relaxed line-clamp-2">
                            {language === 'ru' ? currentAd.descriptionRu : currentAd.descriptionEn}
                          </p>
                        </div>
                      </div>

                      {/* Right: Revenue metrics & Action buttons */}
                      <div className="flex flex-col sm:flex-row items-stretch md:flex-col lg:flex-row gap-3 w-full md:w-auto flex-shrink-0">
                        {/* Live Monetization Dashboard */}
                        <div className="bg-white border border-orange-200 rounded-2xl p-3 flex flex-col justify-center items-center text-center shadow-xs min-w-[130px]">
                          <span className="text-[8px] font-black uppercase text-slate-400 tracking-wider">
                            📊 {language === 'ru' ? 'Баланс Рекламы:' : 'Ad Revenue Balance:'}
                          </span>
                          <span className="text-sm font-black text-orange-600 font-mono mt-0.5 animate-pulse">
                            {adBalance.toLocaleString()} СОМ
                          </span>
                          <span className="text-[8px] text-slate-400 mt-0.5">
                            👉 {adClicksCount} {language === 'ru' ? 'кликов зарегистрировано' : 'total clicks registered'}
                          </span>
                        </div>

                        {/* Interactive Click buttons */}
                        <div className="flex flex-col gap-1.5 justify-center flex-1 sm:flex-initial">
                          <button
                            onClick={() => handleAdClick(currentAd)}
                            className="bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-[10px] uppercase tracking-wider py-2.5 px-4 rounded-xl shadow-md shadow-orange-700/20 active:scale-95 transition-transform duration-150 cursor-pointer text-center"
                          >
                            🖱️ {language === 'ru' ? 'Кликнуть по рекламе (+30 сом)' : 'Click to support (+30 Som)'}
                          </button>
                          
                          <button
                            onClick={() => setShowAdNetworkModal(true)}
                            className="bg-white/95 hover:bg-white border border-orange-200 text-orange-700 font-extrabold text-[10px] uppercase tracking-wider py-2 px-3 rounded-xl shadow-xs transition-all cursor-pointer text-center"
                          >
                            📢 {language === 'ru' ? 'Разместить свой баннер' : 'Promote My Banner'}
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })()
            )}
            
            {/* Quick Markets bar */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-sm">
              <h3 className="font-bold text-[10px] text-slate-400 uppercase tracking-wider mb-3">
                🛍️ {language === 'ru' ? 'Быстрый переход по рынкам Бишкека (Раунд-Пилюли):' : 'Bishkek Marketplaces (Round Pills):'}
              </h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedMarketId(null)}
                  className={`px-4.5 py-2 text-xs font-bold rounded-full border transition-all ${
                    !selectedMarketId ? 'bg-green-50 border-green-200 text-green-700 shadow-xs' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {language === 'ru' ? 'Все рынки' : 'All Bazaars'}
                </button>
                {bishkekMarkets.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setSelectedMarketId(m.id)}
                    className={`px-4.5 py-2 text-xs font-bold rounded-full border transition-all ${
                      selectedMarketId === m.id ? 'bg-green-50 border-green-200 text-green-700 shadow-xs' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    📍 {language === 'ru' ? m.nameRu : language === 'kg' ? m.nameKg : m.nameEn}
                  </button>
                ))}
              </div>
            </div>

            {/* Products grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {filteredProducts.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200/60 hover:border-green-300 hover:shadow-lg hover:shadow-green-50/40 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="relative h-44 bg-slate-50">
                    <img
                      src={p.image}
                      alt={p.nameRu}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-2 left-2 bg-green-500 text-white text-[9px] font-bold px-2.5 py-1 rounded-lg shadow-sm">
                      📍 {bishkekMarkets.find((m) => m.id === p.marketId)?.nameRu || 'Базар'}
                    </span>
                    <span className="absolute bottom-2 right-2 bg-slate-950/80 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md">
                      ★ {p.rating}
                    </span>
                  </div>

                  <div className="p-4 space-y-1.5">
                    <h4 className="font-bold text-xs text-slate-800 line-clamp-1">
                      {language === 'ru' ? p.nameRu : language === 'kg' ? p.nameKg : p.nameEn}
                    </h4>
                    <p className="text-[10px] text-slate-400 leading-relaxed line-clamp-2">
                      {language === 'ru' ? p.descriptionRu : language === 'kg' ? p.descriptionKg : p.descriptionEn}
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <strong className="text-green-700 text-xs font-mono">
                        {p.price} сом / {language === 'ru' ? p.unitRu : language === 'kg' ? p.unitKg : p.unitEn}
                      </strong>
                      <span className="text-[8px] text-green-700 font-bold bg-green-50 px-1.5 py-0.5 rounded uppercase">
                        {language === 'ru' ? 'Доставка' : 'Delivery'}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 pt-0">
                    <button
                      onClick={() => handleAddToCart(p)}
                      className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 rounded-xl text-xs transition-colors flex items-center justify-center gap-1 cursor-pointer active:scale-95 duration-150"
                    >
                      <Plus className="w-4 h-4" />
                      {language === 'ru' ? 'Добавить' : 'Add to cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* BAZZONE BOARD PROMOTION CARD */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-6 shadow-xl border border-slate-800/80 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
              
              <div className="flex flex-col lg:flex-row items-stretch justify-between gap-6 relative z-10">
                {/* Information Block */}
                <div className="space-y-4 flex-1">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-lg text-[9px] font-black uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span>
                    {language === 'ru' ? 'Доска частных объявлений Бишкека' : 'Bishkek Peer-to-Peer Board'}
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-sm font-extrabold text-white tracking-tight uppercase">
                      {language === 'ru' ? '📢 Хотите продать свои овощи или домашние продукты?' : '📢 Selling your homegrown vegetables or produce?'}
                    </h3>
                    <p className="text-[11px] text-slate-300 leading-relaxed max-w-xl">
                      {language === 'ru' 
                        ? 'Размещайте бесплатные объявления на нашей доске Bazzone! Без посредников, переплат и комиссий напрямую жителям столицы.'
                        : 'Post free ads on our peer-to-peer Bazzone Board! Sell directly to your neighbors in Bishkek without any commissions.'}
                    </p>
                  </div>

                  {/* Dynamic Q&A guides addressing the user's exact questions */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-[10px] leading-relaxed">
                    <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                      <strong className="block text-emerald-400 font-bold mb-1">
                        ❓ {language === 'ru' ? 'Как рекламировать?' : 'How to advertise?'}
                      </strong>
                      <span className="text-slate-400">
                        {language === 'ru' ? 'Заполните простую форму: название, цену, описание вашего товара и фото.' : 'Just fill out a simple form: name, price, description & add a photo.'}
                      </span>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                      <strong className="block text-emerald-400 font-bold mb-1">
                        🎯 {language === 'ru' ? 'Куда идет реклама?' : 'Where is it shown?'}
                      </strong>
                      <span className="text-slate-400">
                        {language === 'ru' ? 'Публикуется на доске объявлений Bazzone для сотен пользователей прямо сейчас.' : 'Instantly published to our public Bazzone Board for all local citizens.'}
                      </span>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                      <strong className="block text-emerald-400 font-bold mb-1">
                        📦 {language === 'ru' ? 'Где выгрузить товар?' : 'Where to upload?'}
                      </strong>
                      <span className="text-slate-400">
                        {language === 'ru' ? 'Нажмите кнопку ниже, чтобы перейти в Объявления и сразу выгрузить товар.' : 'Click below to switch to the Classifieds board and upload.'}
                      </span>
                    </div>
                  </div>

                  {/* Main Action buttons */}
                  <div className="flex flex-wrap gap-2.5 pt-1.5">
                    <button
                      onClick={() => {
                        setActiveTab('classifieds');
                        setAutoOpenAdModal(true);
                      }}
                      className="bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs px-5 py-3 rounded-2xl shadow-lg shadow-emerald-950/50 transition-all active:scale-95 duration-150 cursor-pointer flex items-center gap-1.5"
                    >
                      <PlusCircle className="w-4 h-4" />
                      {language === 'ru' ? 'Выгрузить свой товар' : 'Upload My Product'}
                    </button>
                    <button
                      onClick={() => setActiveTab('classifieds')}
                      className="bg-white/10 hover:bg-white/15 border border-white/10 text-white font-extrabold text-xs px-4 py-3 rounded-2xl transition-all cursor-pointer"
                    >
                      {language === 'ru' ? 'Смотреть все объявления' : 'Browse All Ads'}
                    </button>
                  </div>
                </div>

                {/* Vertical Live Preview Column */}
                <div className="lg:w-80 flex flex-col justify-between bg-white/5 border border-white/10 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-emerald-400">
                      ⚡ {language === 'ru' ? 'Сейчас продают:' : 'Active Offers:'}
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono">
                      {ads.length} {language === 'ru' ? 'предложений' : 'offers'}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {ads.slice(0, 2).map((ad) => (
                      <div 
                        key={ad.id} 
                        onClick={() => {
                          setActiveTab('classifieds');
                        }}
                        className="bg-white/10 hover:bg-white/15 border border-white/10 rounded-xl p-2.5 flex items-center gap-2.5 transition-all cursor-pointer"
                      >
                        <img 
                          src={ad.image} 
                          alt={ad.nameRu} 
                          className="w-10 h-10 object-cover rounded-lg"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-[11px] text-white truncate">
                            {language === 'ru' ? ad.nameRu : language === 'kg' ? ad.nameKg : ad.nameEn}
                          </h4>
                          <p className="text-[9px] text-slate-400 flex items-center gap-1 mt-0.5">
                            <span>👤 {ad.sellerName}</span>
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="text-[11px] font-bold text-emerald-400 font-mono">
                            {ad.price} сом
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="text-[9px] text-slate-400 leading-tight">
                    💡 {language === 'ru' ? 'Все объявления модерируются администратором Bazzone для защиты от мошенников.' : 'All ads are verified by Bazzone admin for your security.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick instructions for newcomers */}
            <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="bg-blue-500 p-2.5 rounded-xl text-white shadow-lg shadow-blue-200/80">
                  <HelpCircle className="w-5 h-5 animate-bounce" />
                </div>
                <div>
                  <h4 className="font-extrabold text-xs text-slate-800">
                    {language === 'ru' ? 'Впервые на Bazzone?' : 'New to Bazzone?'}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {language === 'ru' ? 'Пройдите быстрое обучение с AI Ассистентом и получите бонусы!' : 'Take our quick interactive tour with AI and claim rewards!'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowAiSheet(true);
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all active:scale-95 duration-150"
              >
                {language === 'ru' ? 'Показать инструкцию' : 'Start AI Tour'}
              </button>
            </div>
          </div>
        )}

        {/* CLASSIFIEDS LALAFO VIEW */}
        {activeTab === 'classifieds' && (
          <Classifieds
            language={language}
            ads={ads}
            onAddAd={handleAddAd}
            onSelectProduct={(p) => {
              setActiveProduct(p);
              handleAddToCart(p);
            }}
            autoOpenCreateModal={autoOpenAdModal}
            onCloseCreateModal={() => setAutoOpenAdModal(false)}
            onGoToMarket={() => setActiveTab('market')}
          />
        )}

        {/* INTERACTIVE MAP VIEW */}
        {activeTab === 'map' && (
          <InteractiveMap
            language={language}
            selectedMarketId={selectedMarketId}
            onSelectMarket={(id) => {
              setSelectedMarketId(id);
              if (id) {
                // Keep view
              }
            }}
          />
        )}

        {/* REELS AND LIVE STREAM VIEW */}
        {activeTab === 'media' && <MediaHub language={language} />}

        {/* MBANK WALLET VIEW */}
        {activeTab === 'wallet' && (
          <WalletHub
            language={language}
            wallet={wallet}
            onApplyPromoCode={handleApplyPromoCode}
            onDeposit={handleDeposit}
            promoCodeSuccess={promoCodeSuccess}
            promoCodeError={promoCodeError}
          />
        )}

        {/* PERSONAL CABINET VIEW */}
        {activeTab === 'cabinet' && (
          <Cabinet
            language={language}
            onChangeLanguage={setLanguage}
            theme={theme}
            onChangeTheme={setTheme}
            wallpaper={wallpaper}
            onChangeWallpaper={setWallpaper}
            orders={orders}
            isVip={isVip}
            onSubscribe={() => {
              setIsVip(true);
              setToastMessage(language === 'ru' ? 'Вы подписались на VIP Premium! Доставка бесплатна.' : 'VIP Premium active! Free courier delivery.');
            }}
            onDeleteAccount={handleDeleteAccount}
            notifications={notifications}
          />
        )}

      </main>

      {/* FLOAT SUPPORT CHAT WITH ADMIN ("чат поддержка с администратором") */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end">
        {showAdminChat && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-2xl overflow-hidden w-80 h-[380px] flex flex-col justify-between mb-2 animate-scaleUp text-xs">
            {/* Header */}
            <div className="bg-gray-900 text-white p-3.5 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
                <div>
                  <h4 className="font-bold text-xs">{language === 'ru' ? 'Поддержка Bazzone' : 'Bazzone Support'}</h4>
                  <span className="text-[8px] text-gray-400">Администратор онлайн</span>
                </div>
              </div>
              <button onClick={() => setShowAdminChat(false)} className="text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Message Feed */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-gray-50/50">
              {adminMessages.map((m) => (
                <div key={m.id} className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-2.5 rounded-xl max-w-[85%] leading-relaxed ${
                    m.sender === 'user' ? 'bg-emerald-600 text-white rounded-tr-none' : 'bg-white border border-gray-100 shadow-sm rounded-tl-none text-gray-700'
                  }`}>
                    <p>{m.text}</p>
                    <span className="block text-[8px] opacity-60 text-right mt-1">{m.timestamp}</span>
                  </div>
                </div>
              ))}
              {isAdminTyping && (
                <span className="text-[9px] text-gray-400 italic">Админ печатает ответ...</span>
              )}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendAdminMessage} className="p-2 border-t border-gray-100 flex gap-1 bg-white">
              <input
                type="text"
                value={adminInput}
                onChange={(e) => setAdminInput(e.target.value)}
                placeholder={language === 'ru' ? 'Напишите админу...' : 'Message admin...'}
                className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1.5 focus:outline-none"
              />
              <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-lg">
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}

        <button
          onClick={() => setShowAdminChat(!showAdminChat)}
          className="bg-gray-900 text-white p-3.5 rounded-full shadow-2xl hover:bg-black transition-all flex items-center justify-center group"
        >
          <MessageSquare className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-bold text-xs pl-0 group-hover:pl-2">
            {language === 'ru' ? 'Чат с админом' : 'Chat with Admin'}
          </span>
        </button>
      </div>

      {/* FLOAT AI ASSISTANT OVERLAY SHEET */}
      {showAiSheet && (
        <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="max-w-md w-full relative">
            <AiAssistant
              language={language}
              onClose={() => setShowAiSheet(false)}
              walletBalance={wallet.balance}
              onSelectProduct={(p) => {
                setActiveProduct(p);
                handleAddToCart(p);
                setShowAiSheet(false);
              }}
            />
          </div>
        </div>
      )}

      {/* CART DRAWER / CHECKOUT MODAL */}
      {showCartDrawer && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-50 flex justify-end">
          <div className="bg-white max-w-md w-full h-full p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                <h3 className="font-extrabold text-base text-gray-800 flex items-center gap-1.5">
                  <CartIcon className="text-emerald-600" />
                  {language === 'ru' ? 'Корзина заказов' : 'Shopping Basket'}
                </h3>
                <button onClick={() => setShowCartDrawer(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {checkoutStep === 'cart' && (
                <div className="space-y-4 mt-4">
                  {cart.length > 0 ? (
                    <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-1">
                      {cart.map((item) => (
                        <div key={item.product.id} className="flex items-center justify-between p-3 rounded-xl border border-gray-100 bg-gray-50/50 text-xs">
                          <div className="flex items-center gap-2.5">
                            <img src={item.product.image} alt={item.product.nameRu} className="w-12 h-12 object-cover rounded" referrerPolicy="no-referrer" />
                            <div>
                              <h4 className="font-bold text-gray-800 line-clamp-1">
                                {language === 'ru' ? item.product.nameRu : item.product.nameKg ? item.product.nameKg : item.product.nameEn}
                              </h4>
                              <span className="font-mono text-gray-500 font-semibold">{item.product.price} сом</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <button onClick={() => handleUpdateCartQty(item.product.id, -1)} className="p-1 hover:bg-gray-200 rounded">
                              <Minus className="w-3.5 h-3.5 text-gray-500" />
                            </button>
                            <span className="font-mono font-bold text-gray-700">{item.quantity}</span>
                            <button onClick={() => handleUpdateCartQty(item.product.id, 1)} className="p-1 hover:bg-gray-200 rounded">
                              <Plus className="w-3.5 h-3.5 text-gray-500" />
                            </button>
                          </div>
                        </div>
                      ))}

                      <div className="pt-4 border-t border-gray-100 space-y-2">
                        <div className="flex justify-between text-xs font-bold text-gray-700">
                          <span>{language === 'ru' ? 'Подытог:' : 'Subtotal:'}</span>
                          <span className="font-mono">{cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)} сом</span>
                        </div>
                        <button
                          onClick={() => setCheckoutStep('shipping')}
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs transition-colors shadow-sm"
                        >
                          {language === 'ru' ? 'Продолжить оформление' : 'Proceed to Checkout'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12 text-gray-400 space-y-1.5">
                      <ShoppingBag className="w-12 h-12 mx-auto text-gray-300" />
                      <p className="font-bold text-xs text-gray-500">{language === 'ru' ? 'Себет бош' : 'Your cart is empty'}</p>
                    </div>
                  )}
                </div>
              )}

              {checkoutStep === 'shipping' && (
                <div className="space-y-4 mt-4 text-xs">
                  <h4 className="font-bold text-xs uppercase text-gray-400 tracking-wider">
                    🚚 {language === 'ru' ? 'Параметры Доставки и Оплаты' : 'Shipping & Payment Parameters'}
                  </h4>

                  {/* Delivery Provider Options */}
                  <div className="space-y-2">
                    <label className="block font-bold text-gray-600">{language === 'ru' ? 'Выберите службу доставки:' : 'Delivery Service Provider:'}</label>
                    {[
                      { id: 'bazzone_courier', name: 'Bazzone Собственный курьер', price: 80, time: '30-40 мин', desc: 'Свежие фрукты и овощи' },
                      { id: 'glovo_fast', name: 'Glovo Экспресс Доставка', price: 150, time: '15-20 мин', desc: 'Малые корзины и еда из кафе' },
                      { id: 'yandex_cargo', name: 'Яндекс Доставка / Грузовое такси', price: 300, time: '25-35 мин', desc: 'Для больших мешков и опта' },
                    ].map((srv) => (
                      <button
                        type="button"
                        key={srv.id}
                        onClick={() => setDeliveryType(srv.id as any)}
                        className={`w-full p-3 rounded-xl border text-left flex justify-between items-center transition-all ${
                          deliveryType === srv.id ? 'border-emerald-500 bg-emerald-50/40' : 'border-gray-100 hover:bg-gray-50'
                        }`}
                      >
                        <div>
                          <strong className="block font-bold text-gray-700">{srv.name}</strong>
                          <span className="text-[10px] text-gray-400 block">{srv.desc} • {srv.time}</span>
                        </div>
                        <span className="font-mono font-bold text-emerald-700">
                          {isVip ? '0 сом (VIP)' : `${srv.price} сом`}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Shipping Address */}
                  <div className="space-y-1">
                    <label className="block font-bold text-gray-600">{language === 'ru' ? 'Адрес доставки в Бишкеке:' : 'Bishkek Destination Address:'}</label>
                    <input
                      type="text"
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2"
                    />
                  </div>

                  {/* Pay Method details */}
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 space-y-1">
                    <p className="font-bold text-gray-700">{language === 'ru' ? 'Способ оплаты:' : 'Payment Method:'}</p>
                    <p className="text-emerald-700 font-medium">✓ {language === 'ru' ? 'МБанк Онлайн / Bazzone Кошелек' : 'MBank Online Debit / Bazzone Wallet'}</p>
                    <div className="flex justify-between text-[10px] text-gray-400 pt-1.5 border-t border-gray-200/50">
                      <span>Доступный баланс:</span>
                      <span className="font-mono font-bold text-gray-700">{wallet.balance} сом</span>
                    </div>
                  </div>

                  {/* Bill summary */}
                  <div className="pt-4 border-t border-gray-100 space-y-2">
                    <div className="flex justify-between font-bold text-gray-700">
                      <span>{language === 'ru' ? 'Доставка:' : 'Delivery fee:'}</span>
                      <span className="font-mono">{isVip ? '0 сом' : `${getDeliveryFee()} сом`}</span>
                    </div>
                    <div className="flex justify-between font-black text-sm text-gray-800">
                      <span>{language === 'ru' ? 'Итого к оплате:' : 'Total due:'}</span>
                      <span className="font-mono text-emerald-700">
                        {cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0) + getDeliveryFee()} сом
                      </span>
                    </div>

                    <button
                      onClick={handleCheckout}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-xs shadow-md transition-transform transform active:scale-95 mt-2"
                    >
                      {language === 'ru' ? 'Оплатить и заказать через МБанк' : 'Pay & Dispatch via MBank'}
                    </button>
                  </div>
                </div>
              )}

              {checkoutStep === 'success' && (
                <div className="text-center py-12 space-y-4 animate-scaleUp text-xs">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
                    <Check className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold text-sm text-gray-800">
                    {language === 'ru' ? 'Заказ успешно оплачен!' : 'Order Dispatched Successfully!'}
                  </h4>
                  <p className="text-gray-500 leading-relaxed max-w-xs mx-auto">
                    {language === 'ru' 
                      ? 'Оплата произведена без комиссии через МБанк Онлайн. Яндекс / Glovo курьер уже в пути. Вы можете отслеживать статус в Личном Кабинете.'
                      : 'Payment completed via MBank online. Your Yandex / Glovo courier is now on their way.'}
                  </p>
                  <button
                    onClick={() => {
                      setShowCartDrawer(false);
                      setActiveTab('cabinet');
                    }}
                    className="bg-gray-900 hover:bg-black text-white font-bold px-5 py-2 rounded-xl"
                  >
                    {language === 'ru' ? 'Перейти к заказам' : 'Track Orders'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 border border-slate-800 text-white text-xs font-bold px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 animate-bounce">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-slate-400 hover:text-white font-black text-xs ml-2 cursor-pointer">✕</button>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl animate-scaleUp border border-slate-100 text-xs text-slate-700 space-y-4">
            <h4 className="font-extrabold text-sm text-slate-800">
              {language === 'ru' ? 'Подтверждение удаления' : 'Delete Confirmation'}
            </h4>
            <p className="text-slate-500 leading-relaxed">
              {language === 'ru'
                ? 'Вы действительно хотите полностью стереть ваш аккаунт Bazzone и обнулить баланс МБанк кошелька?'
                : 'Are you sure you want to permanently delete your account?'}
            </p>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 cursor-pointer"
              >
                {language === 'ru' ? 'Отмена' : 'Cancel'}
              </button>
              <button
                onClick={() => {
                  setShowConfirmModal(false);
                  setToastMessage(language === 'ru' ? 'Ваш аккаунт стерт. Возврат к гостевой сессии.' : 'Account purged successfully.');
                  setTimeout(() => {
                    window.location.reload();
                  }, 2000);
                }}
                className="px-4 py-2 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 cursor-pointer"
              >
                {language === 'ru' ? 'Удалить навсегда' : 'Delete Forever'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* IMMERSIVE VERTICAL VIDEO REEL PREVIEW MODAL */}
      {activeVideoReel && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-[110] flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-3xl overflow-hidden max-w-sm w-full shadow-2xl animate-scaleUp border border-slate-800 relative aspect-[9/16] h-[85vh] sm:h-[80vh] flex flex-col justify-between p-5 text-white">
            
            {/* Background Image mimicking video */}
            <div className="absolute inset-0 z-0">
              <img
                src={activeVideoReel.thumbnail}
                alt="Active video frame"
                className="w-full h-full object-cover filter brightness-[0.7]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Glowing active screen scanline overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/70 z-0 pointer-events-none"></div>

            {/* Header: Seller and Close button */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-500 p-0.5 shadow-md">
                  <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center font-extrabold text-xs text-emerald-400">
                    {activeVideoReel.sellerName[0]}
                  </div>
                </div>
                <div>
                  <h4 className="font-extrabold text-xs">@{activeVideoReel.sellerName}</h4>
                  <span className="text-[8px] text-slate-300 font-mono flex items-center gap-0.5">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                    {language === 'ru' ? 'Активный обзор' : 'Product Preview'}
                  </span>
                </div>
              </div>

              <button 
                onClick={() => setActiveVideoReel(null)}
                className="bg-black/50 hover:bg-black/80 text-white p-2 rounded-full cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Center Play and Visual progress indicator */}
            <div className="relative z-10 self-center flex flex-col items-center justify-center space-y-2 pointer-events-none opacity-90">
              <div className="bg-white/10 backdrop-blur-lg p-5 rounded-full border border-white/20 animate-pulse">
                <Play className="w-10 h-10 text-white fill-white" />
              </div>
              <p className="text-[9px] uppercase tracking-widest font-mono text-slate-300">
                {language === 'ru' ? 'Демонстрация товара в HD' : 'HD Product Demonstration'}
              </p>
            </div>

            {/* Bottom Actions and Video Info */}
            <div className="relative z-10 space-y-3">
              <div className="flex items-end justify-between">
                <div className="space-y-1.5 flex-1 pr-4">
                  <span className="text-[8px] font-black tracking-widest uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-lg inline-block">
                    ⚡ {language === 'ru' ? 'РЕКОМЕНДУЕМЫЙ REEL' : 'FEATURED REEL'}
                  </span>
                  <h3 className="font-black text-xs sm:text-sm leading-snug">
                    {activeVideoReel.title}
                  </h3>
                  <p className="text-[10px] text-slate-300 leading-relaxed">
                    {language === 'ru' 
                      ? 'Оцените качество и спелость наших натуральных фруктов и овощей напрямую с лучших полей Бишкека.'
                      : 'Witness the absolute freshness of our organic produce straight from the finest farms in Bishkek.'}
                  </p>
                </div>

                {/* Vertical Interactive Reaction Bar */}
                <div className="flex flex-col items-center gap-3 bg-black/40 backdrop-blur-md p-2.5 rounded-2xl border border-white/10">
                  <button className="flex flex-col items-center text-red-500 hover:scale-110 active:scale-95 transition-all cursor-pointer">
                    <Heart className="w-5 h-5 fill-red-500" />
                    <span className="text-[8px] font-mono mt-0.5 text-white">1.2k</span>
                  </button>
                  <button className="flex flex-col items-center text-slate-300 hover:scale-110 active:scale-95 transition-all cursor-pointer">
                    <MessageSquare className="w-5 h-5" />
                    <span className="text-[8px] font-mono mt-0.5 text-white">48</span>
                  </button>
                  <button className="flex flex-col items-center text-slate-300 hover:scale-110 active:scale-95 transition-all cursor-pointer">
                    <Volume2 className="w-5 h-5 text-emerald-400 animate-bounce" />
                    <span className="text-[8px] font-mono mt-0.5 text-white">On</span>
                  </button>
                </div>
              </div>

              {/* Progress Bar simulation */}
              <div className="w-full bg-white/20 h-1 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-2/3 rounded-full animate-[pulse_2s_infinite]"></div>
              </div>

              {/* Call To Action Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => {
                    setActiveVideoReel(null);
                    setActiveTab('market');
                    setToastMessage(language === 'ru' ? 'Перенаправлено к заказу товара!' : 'Redirected to product listing!');
                  }}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-[10px] uppercase tracking-wider py-3 rounded-xl shadow-lg transition-transform active:scale-95 duration-150 cursor-pointer text-center"
                >
                  🛒 {language === 'ru' ? 'Купить товар' : 'Buy Product'}
                </button>
                <button
                  onClick={() => {
                    setActiveVideoReel(null);
                    setActiveTab('media');
                  }}
                  className="bg-white/10 hover:bg-white/15 border border-white/10 text-white font-extrabold text-[10px] uppercase tracking-wider py-3 rounded-xl transition-all cursor-pointer text-center"
                >
                  🎥 {language === 'ru' ? 'Другие Эфиры' : 'Watch More'}
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* BAZZONE MONETIZATION AD NETWORK PARTNER CENTER */}
      {showAdNetworkModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl animate-scaleUp border border-slate-100 text-xs text-slate-700 space-y-6 relative max-h-[90vh] overflow-y-auto">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 shadow-sm">
                  <Megaphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-sm text-slate-800 tracking-tight">
                    {language === 'ru' ? 'Рекламная Сеть Bazzone Ad Network' : 'Bazzone Ad Network'}
                  </h3>
                  <p className="text-[10px] text-slate-400">
                    {language === 'ru' ? 'Зарабатывайте реальный доход на просмотрах и кликах' : 'Monetize views and banner clicks'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowAdNetworkModal(false)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-500 p-1.5 rounded-full cursor-pointer transition-colors animate-pulse"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Part 1: Real-time Earnings Dashboard & Withdrawal */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50/60 border border-orange-200/60 rounded-2xl p-4 space-y-4">
              <h4 className="font-extrabold text-xs text-orange-800 uppercase tracking-wider flex items-center gap-1.5">
                💰 {language === 'ru' ? 'Статистика Вашей Монетизации:' : 'Your Monetization Statistics:'}
              </h4>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white p-3 rounded-xl border border-orange-100 shadow-2xs">
                  <span className="text-[9px] text-slate-400 block font-bold">
                    {language === 'ru' ? 'Баланс к выплате:' : 'Balance to Payout:'}
                  </span>
                  <span className="text-base font-black text-slate-800 font-mono mt-0.5 block">
                    {adBalance.toLocaleString()} СОМ
                  </span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-orange-100 shadow-2xs">
                  <span className="text-[9px] text-slate-400 block font-bold">
                    {language === 'ru' ? 'Эффективность CTR:' : 'Ad Click CTR:'}
                  </span>
                  <span className="text-base font-black text-slate-800 font-mono mt-0.5 block">
                    {((adClicksCount / 142) * 10).toFixed(1)}%
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 bg-white p-3 rounded-xl border border-orange-100">
                <div className="flex-1 text-center sm:text-left">
                  <p className="font-extrabold text-[10px] text-slate-800">
                    {language === 'ru' ? 'Вывести заработанные средства' : 'Withdraw earned funds'}
                  </p>
                  <p className="text-[9px] text-slate-400 mt-0.5">
                    {language === 'ru' 
                      ? 'Мгновенный перевод на вашу карту МБанк без комиссий' 
                      : 'Instant transfer to your MBank Wallet with 0% fee'}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={adBalance <= 0}
                  onClick={() => {
                    if (adBalance <= 0) return;
                    setWallet((prev) => ({
                      ...prev,
                      balance: prev.balance + adBalance,
                      transactions: [
                        {
                          id: `ad_withdrawal_${Date.now()}`,
                          type: 'deposit',
                          amount: adBalance,
                          descriptionEn: 'Withdrawn ad revenue payout to card wallet',
                          descriptionRu: 'Вывод заработанных на рекламе средств на кошелек',
                          descriptionKg: 'Жарнамадан чогулган акчаны капчыкка чыгаруу',
                          date: new Date().toLocaleString(),
                        },
                        ...prev.transactions
                      ]
                    }));
                    setToastMessage(language === 'ru' ? `🎉 Успешно переведено ${adBalance} сом на баланс МБанк!` : `🎉 Successfully transferred ${adBalance} KGS to MBank!`);
                    setAdBalance(0);
                  }}
                  className={`w-full sm:w-auto font-black text-[10px] uppercase tracking-wider py-2.5 px-4 rounded-xl transition-all ${
                    adBalance > 0 
                      ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-md cursor-pointer' 
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  💵 {language === 'ru' ? 'Вывести на карту' : 'Withdraw to Card'}
                </button>
              </div>
            </div>

            {/* Part 2: Place advertisement form */}
            <form onSubmit={handleCreateCustomAd} className="space-y-4 border-t border-slate-100 pt-4">
              <div className="space-y-1">
                <h4 className="font-extrabold text-xs text-slate-800 uppercase tracking-wider">
                  📢 {language === 'ru' ? 'Разместить Своё Объявление в Ротацию:' : 'Promote Your Product Banner:'}
                </h4>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  {language === 'ru' 
                    ? 'Покажите свой товар всем покупателям Бишкека! Баннер будет крутиться на главной странице маркетплейса.' 
                    : 'Show your organic foods to all shoppers in Bishkek! Your banner rotates prominently at the top of the app.'}
                </p>
              </div>

              <div className="space-y-3.5">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                    {language === 'ru' ? 'Заголовок рекламы (товара):' : 'Ad Title / Product Name:'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={language === 'ru' ? 'Например: Самый сладкий урюк из Баткена!' : 'e.g. Sweetest organic apricots!'}
                    value={adCreationTitle}
                    onChange={(e) => setAdCreationTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-xs bg-slate-50/50"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                    {language === 'ru' ? 'Текст описания акции:' : 'Promotional Description:'}
                  </label>
                  <textarea
                    required
                    rows={2}
                    placeholder={language === 'ru' ? 'Например: Скидка 15% при покупке от 3 кг. Доставим курьером за 15 минут.' : 'e.g. 15% off when buying over 3 kg.'}
                    value={adCreationDesc}
                    onChange={(e) => setAdCreationDesc(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-xs bg-slate-50/50 resize-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                    {language === 'ru' ? 'URL изображения баннера (необязательно):' : 'Banner Image URL (optional):'}
                  </label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={adCreationUrl}
                    onChange={(e) => setAdCreationUrl(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-xs bg-slate-50/50"
                  />
                </div>
              </div>

              {/* Price Tag and Pay Button */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-150 flex items-center justify-between">
                <div>
                  <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">
                    {language === 'ru' ? 'Стоимость суток:' : 'Cost per day:'}
                  </span>
                  <span className="text-xs font-black text-slate-800 font-mono">
                    500 KGS
                  </span>
                  <span className="text-[8px] text-slate-400 block">
                    ({language === 'ru' ? 'Списывается с МБанк кошелька' : 'Deducted from MBank Wallet'})
                  </span>
                </div>
                
                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-950 text-white font-extrabold text-[10px] uppercase tracking-wider py-3 px-5 rounded-xl transition-transform active:scale-95 duration-150 cursor-pointer"
                >
                  🚀 {language === 'ru' ? 'Запустить Рекламу' : 'Launch Ad'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
