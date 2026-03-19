export default function StoreInfo() {
  return (
    <section className="py-20 bg-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl font-bold text-center mb-16 text-gray-800 tracking-wider">
          店鋪資訊
        </h2>

        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 flex flex-col md:flex-row gap-12 items-center md:items-start border border-gray-100">
          <div className="w-full md:w-1/2 flex justify-center shrink-0">
            <div className="rounded-xl overflow-hidden shadow-md max-w-sm w-full border-4 border-white">
              <img
                src="https://silk-beauty.shop/wp-content/uploads/2023/09/2023-09-04-184246-300x224.jpg"
                alt="店鋪內外觀"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          <div className="w-full md:w-1/2 space-y-6 text-gray-700">
            <h3 className="text-2xl font-bold text-gray-900 border-b-2 border-gold pb-4 mb-8">SILK</h3>

            <dl className="space-y-4 text-base md:text-lg">
              <div className="flex items-start">
                <dt className="w-24 font-semibold shrink-0 text-gray-800">地址</dt>
                <dd>大阪府池田市槻木町１-６ ONLY ONE 池田１Ｆ</dd>
              </div>
              <div className="flex items-start">
                <dt className="w-24 font-semibold shrink-0 text-gray-800">公休日</dt>
                <dd>每週一／第1、3週的週二</dd>
              </div>
              <div className="flex items-start">
                <dt className="w-24 font-semibold shrink-0 text-gray-800">營業時間</dt>
                <dd>10:00～18:30</dd>
              </div>
              <div className="flex items-start">
                <dt className="w-24 font-semibold shrink-0 text-gray-800 mt-1">聯絡我們</dt>
                <dd>
                  <a
                    href="https://lin.ee/rPawrtC"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-[#06C755] font-bold hover:opacity-80 transition-opacity bg-green-50 px-4 py-2 rounded-full mt-1 border border-green-100"
                  >
                    請透過 LINE 與我們聯繫
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
