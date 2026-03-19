export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-gray-50 flex flex-col items-center pb-12">
      {/* Main visual */}
      <div className="w-full max-h-[80vh] overflow-hidden flex justify-center items-center">
        <img
          src="https://silk-beauty.shop/wp-content/uploads/2023/09/SILK-外観.jpeg"
          alt="SILK 外観"
          className="w-full h-auto object-cover max-w-7xl mx-auto"
        />
      </div>

      {/* Intro text area */}
      <div className="container mx-auto px-4 mt-12 flex flex-col items-center text-center space-y-8 max-w-3xl">
        <img
          src="https://silk-beauty.shop/wp-content/uploads/2023/09/メインロゴ使用　　　ＳＩＬＫ-300x300.jpeg"
          alt="SILK ロゴ"
          className="w-48 h-48 rounded-full shadow-lg border-4 border-white object-cover"
        />

        <h2 className="text-2xl md:text-3xl font-medium tracking-wide text-gray-800">
          ～永遠保持美麗的髮型～
        </h2>

        <div className="text-gray-600 leading-relaxed space-y-4 tracking-widest mt-6">
          <p>我們希望成為比任何人都更重視您「秀髮」的沙龍。</p>
          <p>希望您能將您的「秀髮」永遠交給我們照顧。</p>
          <p>私人沙龍「Hair Designers SILK」</p>
          <p>正是基於這樣的理念而誕生的。</p>
          <p>我們珍惜與顧客的關係，提供髮型的全方位支援。</p>
          <p>接待採完全預約制，並會與您分享日常護髮及造型技巧。</p>
          <p>如有需要，我們也會提供飲食與營養方面的建議。</p>
          <p>若您有任何關於頭髮的煩惱，歡迎隨時與我們諮詢。</p>
        </div>
      </div>
    </section>
  );
}
