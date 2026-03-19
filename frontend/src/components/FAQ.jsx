import { useState } from 'react';

export default function FAQ() {
  const faqs = [
    {
      q: "需要預約嗎？",
      a: "是的，本店採完全預約制，請透過 <a href='https://lin.ee/rPawrtC' target='_blank' rel='noopener noreferrer' class='text-[#06C755] font-bold hover:underline'>LINE</a> 或 <a href='https://beauty.hotpepper.jp/slnH000304918/' target='_blank' rel='noopener noreferrer' class='text-gray-800 font-bold hover:underline'>HotPepper Beauty</a> 預約後來店。"
    },
    {
      q: "想詢問關於店鋪或施術的問題",
      a: "感謝您的詢問，請透過專用 LINE 傳送您的電話號碼與問題內容，我們將會回覆您。\n若文字難以說明清楚，我們將會致電給您。"
    },
    {
      q: "可以無現金支付嗎？",
      a: "是的，可以。\n可使用 Visa／Mastercard／JCB／American Express／Diners Club／Discover／PayPay／iD／QUICPay／楽天Pay／交通系IC卡。"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl font-bold text-center mb-16 text-gray-800 tracking-wider">
          常見問題
        </h2>

        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} question={faq.q} answer={faq.a} />
          ))}
        </div>

        <div className="mt-20 pt-10 border-t border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
           <a href="https://silk-beauty.shop/customer/" className="text-center py-4 px-6 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-gray-700 font-medium">施術案例與評價請點此</a>
           <a href="https://silk-beauty.shop/d/" className="text-center py-4 px-6 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-gray-700 font-medium">一般選單請點此</a>
           <a href="https://silk-beauty.shop/blog/" className="text-center py-4 px-6 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-gray-700 font-medium">owner SHIGE 的部落格</a>
           <a href="http://hair-desiners-silk.square.site/" target="_blank" rel="noopener noreferrer" className="text-center py-4 px-6 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-gray-700 font-medium">線上購買 SILK 產品</a>
           <a href="https://lin.ee/rPawrtC" target="_blank" rel="noopener noreferrer" className="text-center py-4 px-6 border-2 border-[#06C755] text-[#06C755] font-bold rounded hover:bg-green-50 transition-colors md:col-span-2">LINE 加入好友</a>
        </div>
      </div>
    </section>
  );
}

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-lg bg-white overflow-hidden shadow-sm transition-all duration-300">
      <button
        className="w-full flex justify-between items-center px-6 py-5 bg-gray-50 hover:bg-gray-100 focus:outline-none transition-colors"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span className="font-bold text-gray-800 text-left pr-4 flex items-center">
          <span className="text-gold text-2xl mr-3 font-serif italic">Q.</span>
          {question}
        </span>
        <svg
          className={`w-6 h-6 text-gray-500 transform transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div
        className={`transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 py-6 border-t border-gray-100 bg-white">
          <div className="flex items-start">
            <span className="text-gray-400 text-2xl mr-3 font-serif italic font-bold">A.</span>
            <p
              className="text-gray-600 leading-relaxed whitespace-pre-line pt-1"
              dangerouslySetInnerHTML={{ __html: answer }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
