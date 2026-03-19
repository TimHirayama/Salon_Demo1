export default function Reservation() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 tracking-wider">
          預約・聯絡我們
        </h2>

        <div className="flex flex-col items-center mb-16 space-y-6">
          <img
            src="https://silk-beauty.shop/wp-content/uploads/2023/09/woman-792162_1280-300x200.jpg"
            alt="預約諮詢"
            className="rounded-xl shadow-md w-full max-w-[400px] h-auto object-cover"
          />
          <p className="text-center text-gray-600 leading-relaxed text-lg max-w-2xl mt-8">
            歡迎透過下方管道進行預約。
            <br className="hidden md:block" />
            預約前的諮詢也歡迎隨時聯絡我們。
            <br className="hidden md:block" />
            <span className="text-red-500 text-sm mt-4 block font-medium">（恕不接受電話諮詢）</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-3xl mx-auto">
          {/* LINE Reservation */}
          <div className="flex flex-col items-center text-center bg-gray-50 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-2xl font-bold text-[#06C755] mb-6 flex items-center justify-center">
              透過 LINE 預約
            </h3>

            <a
              href="https://lin.ee/rPawrtC"
              target="_blank"
              rel="noopener noreferrer"
              className="mb-8 hover:opacity-80 transition-opacity"
            >
              <img
                src="http://petite-hairesthe.com/wp-content/uploads/2023/03/2023-03-09-6-300x290.png"
                alt="LINE好友追加"
                className="w-48 h-auto object-contain mx-auto border border-gray-100 rounded-lg bg-white p-2 shadow-sm"
              />
            </a>

            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              請點擊「LINE 加入好友按鈕」並加入我們。
            </p>

            <a
              href="https://lin.ee/rPawrtC"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-[#06C755] text-white font-bold rounded-full hover:bg-opacity-90 transition-colors shadow-sm text-lg"
            >
              加入 LINE 好友
            </a>

            <div className="text-left text-sm text-gray-600 mt-8 space-y-3 bg-white p-6 rounded-lg border border-gray-100 w-full shadow-inner">
              <p>加入後，請傳送以下 3 項資訊，我們將為您安排空檔時間。</p>
              <ul className="list-disc list-inside ml-2 text-gray-700 font-medium">
                <li>姓名</li>
                <li>希望的服務項目</li>
                <li>希望的日期與時間</li>
              </ul>
            </div>

            <p className="text-xs text-gray-500 mt-6 leading-relaxed">
              歡迎 24 小時隨時聯絡我們（公休日或非營業時間回覆可能會稍有延遲）。
              「頭髮煩惱與諮詢」、「關於店鋪的問題」等也皆可透過 LINE 受理與回覆，請隨時與我們聯繫。
            </p>
          </div>

          {/* HotPepper Reservation */}
          <div className="flex flex-col items-center text-center bg-gray-50 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              HotPepper 網路預約
            </h3>

            <a
              href="https://beauty.hotpepper.jp/slnH000304918/"
              target="_blank"
              rel="noopener noreferrer"
              className="mb-8 hover:opacity-80 transition-opacity w-full flex justify-center"
            >
              <img
                src="http://petite-esthe.com/wp-content/uploads/2022/12/ダウンロード-1.png"
                alt="HotPepper Beauty"
                className="w-48 h-auto object-contain mx-auto"
              />
            </a>

            <div className="flex-grow flex items-end w-full mt-auto">
              <a
                href="https://beauty.hotpepper.jp/slnH000304918/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-gray-800 text-white font-bold rounded-full hover:bg-gray-700 transition-colors shadow-sm text-lg"
              >
                前往 HotPepper Beauty 預約
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
