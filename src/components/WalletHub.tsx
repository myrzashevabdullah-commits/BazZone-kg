import React, { useState } from 'react';
import { WalletState, Language } from '../types';
import { CreditCard, Wallet, Plus, ArrowUpRight, ArrowDownLeft, Gift, Check, ShieldCheck, Landmark } from 'lucide-react';

interface WalletHubProps {
  language: Language;
  wallet: WalletState;
  onApplyPromoCode: (code: string) => void;
  onDeposit: (amount: number) => void;
  promoCodeSuccess: string | null;
  promoCodeError: string | null;
}

export default function WalletHub({
  language,
  wallet,
  onApplyPromoCode,
  onDeposit,
  promoCodeSuccess,
  promoCodeError,
}: WalletHubProps) {
  const [promoInput, setPromoInput] = useState('');
  const [depositValue, setDepositValue] = useState('500');

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    onApplyPromoCode(promoInput.trim());
  };

  const handleQuickDeposit = () => {
    const amt = Number(depositValue);
    if (!isNaN(amt) && amt > 0) {
      onDeposit(amt);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-scaleUp">
      
      {/* MBank Online Card & Balance Widget */}
      <div className="md:col-span-2 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between space-y-6">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-slate-800 flex items-center gap-2">
              <Wallet className="text-green-500 w-5 h-5" />
              {language === 'ru' ? 'Кошелек Bazzone & МБанк' : language === 'kg' ? 'Bazzone капчыгы & МБанк' : 'Bazzone Wallet & MBank'}
            </h3>
            <span className="text-[10px] bg-blue-50 text-blue-700 font-extrabold px-3 py-1 rounded-full border border-blue-100/50 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> {language === 'ru' ? 'Защищено MBank' : 'Secured by MBank'}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {language === 'ru' ? 'Оплачивайте покупки моментально и без комиссий' : 'Pay instantly without service fees'}
          </p>
        </div>

        {/* MBank Virtual Card UI */}
        <div className="relative bg-slate-900 border border-slate-800 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden group">
          {/* Minimalist ambient lighting gradient */}
          <div className="absolute -top-10 -right-10 w-44 h-44 bg-green-500/15 rounded-full blur-3xl group-hover:bg-green-500/25 transition-all duration-700" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl" />

          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[9px] font-black text-green-400 uppercase tracking-widest">MBANK ONLINE</span>
              <h4 className="text-xl font-black font-sans tracking-tight text-white mt-0.5">
                МБАНК
              </h4>
            </div>
            {/* Minimalist Microchip badge representation */}
            <div className="w-10 h-7 bg-amber-400/20 border border-amber-400/45 rounded-md flex flex-col justify-between p-1">
              <div className="w-full h-0.5 bg-amber-400/30" />
              <div className="w-2/3 h-0.5 bg-amber-400/30" />
              <div className="w-full h-0.5 bg-amber-400/30" />
            </div>
          </div>

          <div className="mt-7 mb-5">
            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">
              {language === 'ru' ? 'Баланс счета' : 'Account Balance'}
            </p>
            <p className="text-3xl font-bold font-mono tracking-tight mt-1 text-white">
              {wallet.balance.toLocaleString()} <span className="text-sm font-medium text-slate-400">сом (KGS)</span>
            </p>
          </div>

          <div className="flex justify-between items-end text-xs font-mono text-slate-300 border-t border-white/10 pt-4">
            <div>
              <p className="text-[8px] text-slate-500 uppercase tracking-wider font-sans font-bold">{language === 'ru' ? 'Владелец' : 'Holder'}</p>
              <p className="font-bold text-white mt-0.5">{wallet.cardHolder}</p>
            </div>
            <div className="text-right">
              <p className="text-[8px] text-slate-500 uppercase tracking-wider font-sans font-bold">{language === 'ru' ? 'Номер карты' : 'Card number'}</p>
              <p className="font-bold text-white mt-0.5">{wallet.cardNumber}</p>
            </div>
          </div>
        </div>

        {/* Deposit Quick Form */}
        <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
              {language === 'ru' ? 'Быстрое пополнение баланса' : 'Quick balance replenishment'}
            </label>
            <div className="flex gap-1.5">
              {['200', '500', '1000', '2000'].map((amt) => (
                <button
                  key={amt}
                  onClick={() => setDepositValue(amt)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all border cursor-pointer ${
                    depositValue === amt 
                      ? 'bg-green-500 border-green-500 text-white shadow-xs' 
                      : 'bg-slate-50 border-slate-200/60 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  +{amt} сом
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleQuickDeposit}
            className="bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-1.5 shadow-md hover:shadow-lg hover:shadow-green-100 transition-all active:scale-95 text-xs cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {language === 'ru' ? `Пополнить на ${depositValue} сом` : `Add ${depositValue} KGS`}
          </button>
        </div>
      </div>

      {/* Promocode & Transactions Side panel */}
      <div className="space-y-6">
        
        {/* Promocode Panel */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-sm space-y-3.5">
          <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
            <Gift className="text-amber-500 w-4 h-4" />
            {language === 'ru' ? 'У меня есть промокод' : 'I have a promocode'}
          </h4>

          <form onSubmit={handleApplyPromo} className="flex gap-2 text-xs">
            <input
              type="text"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder="BISHKEK2026"
              className="flex-1 bg-slate-50 border border-slate-200/60 rounded-xl px-3 py-2 focus:outline-none focus:border-green-500 focus:bg-white font-mono font-bold uppercase transition-all"
            />
            <button
              type="submit"
              className="bg-slate-900 hover:bg-slate-950 text-white px-4 py-2 rounded-xl font-bold transition-all cursor-pointer active:scale-95 text-xs"
            >
              {language === 'ru' ? 'Ввод' : 'Apply'}
            </button>
          </form>

          {promoCodeSuccess && (
            <div className="text-[10px] font-bold text-green-800 bg-green-50 p-2.5 rounded-xl border border-green-100 flex items-center gap-1 animate-fadeIn">
              <Check className="w-3.5 h-3.5 text-green-600" />
              {promoCodeSuccess}
            </div>
          )}
          {promoCodeError && (
            <p className="text-[10px] font-bold text-red-600 bg-red-50/80 p-2.5 rounded-xl border border-red-100 animate-fadeIn">
              {promoCodeError}
            </p>
          )}

          <div className="text-[10px] text-slate-400 bg-slate-50/50 p-3 rounded-xl leading-relaxed">
            💡 {language === 'ru' ? 'Попробуйте промокод ' : 'Try promo '}<strong className="font-mono text-green-700 font-extrabold">BISHKEK2026</strong> {language === 'ru' ? 'для получения 500 бонусных сомов!' : 'to obtain 500 KGS bonus credits!'}
          </div>
        </div>

        {/* Recent Transactions list */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-sm space-y-3.5 h-[260px] overflow-hidden flex flex-col justify-between">
          <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">
            📜 {language === 'ru' ? 'История операций' : 'Transaction History'}
          </h4>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1 mt-2 text-xs scrollbar-hide">
            {wallet.transactions.length > 0 ? (
              wallet.transactions.slice().reverse().map((t) => (
                <div key={t.id} className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200/30 bg-slate-50/30">
                  <div className="flex items-center gap-2 truncate">
                    <div className={`p-1.5 rounded-full ${
                      t.type === 'deposit' || t.type === 'cashback'
                        ? 'bg-green-50 text-green-600'
                        : 'bg-red-50 text-red-600'
                    }`}>
                      {t.type === 'deposit' || t.type === 'cashback' ? (
                        <ArrowDownLeft className="w-3.5 h-3.5" />
                      ) : (
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      )}
                    </div>
                    <div className="truncate">
                      <p className="font-bold text-slate-700 line-clamp-1 truncate">
                        {language === 'ru' ? t.descriptionRu : language === 'kg' ? t.descriptionKg : t.descriptionEn}
                      </p>
                      <span className="text-[8px] text-slate-400 block font-mono mt-0.5">{t.date}</span>
                    </div>
                  </div>
                  <strong className={`font-mono text-xs whitespace-nowrap pl-1 ${
                    t.type === 'deposit' || t.type === 'cashback' ? 'text-green-600' : 'text-red-500'
                  }`}>
                    {t.type === 'deposit' || t.type === 'cashback' ? '+' : '-'}
                    {t.amount} сом
                  </strong>
                </div>
              ))
            ) : (
              <p className="text-center text-slate-400 py-6">{language === 'ru' ? 'Операций еще нет.' : 'No operations recorded.'}</p>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
