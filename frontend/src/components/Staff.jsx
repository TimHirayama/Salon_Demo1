export default function Staff() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl font-bold text-center mb-16 text-gray-800 tracking-wider">
          STAFF
        </h2>

        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 flex flex-col md:flex-row gap-12 items-center md:items-start">
          <div className="w-full md:w-1/3 flex flex-col items-center shrink-0">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-gold pb-2 px-6">
              SHIGE
            </h3>
            <div className="rounded-lg overflow-hidden shadow-md w-48 h-64 border-4 border-white mb-6">
              <img
                src="https://silk-beauty.shop/wp-content/uploads/2023/09/MAKEUP_20230403183854802-225x300.jpg"
                alt="SHIGE"
                className="w-full h-full object-cover"
              />
            </div>

            <a
              href="https://silk-beauty.shop/blog/"
              className="text-gold font-medium hover:underline hover:text-opacity-80 transition-colors"
            >
              owner SHIGE 的部落格
            </a>
          </div>

          <div className="w-full md:w-2/3 text-gray-600 leading-relaxed space-y-4">
            <p className="text-lg font-medium text-gray-800 text-center md:text-left">
              ～為您帶來時常令人感動的技術～
            </p>
            <p>絕不放過顧客頭髮上一絲一毫的變化！</p>
            <p>我們會為您挑選最適合您目前髮質的藥劑，並進行施術。</p>
            <p>個性是徹頭徹尾的關西人（京都出身），有時候有點雞婆（笑）</p>
            <p>毫不保留地提供配合顧客髮質的居家護理建議、造型編髮技巧，以及美容資訊♪</p>
            <p>若您有任何煩惱，請務必來諮詢一次看看＾＾</p>

            <div className="pt-8 mt-8 border-t border-gray-100 flex flex-col items-center md:items-start">
              <h4 className="text-xl font-semibold mb-6 text-gray-800 flex items-center">
                <span className="w-2 h-2 rounded-full bg-red-600 mr-3"></span>
                SHIGE 官方 YouTube
              </h4>
              <p className="mb-6 text-sm">我們也有在經營 YouTube 頻道☟</p>

              <div className="w-full aspect-video rounded-lg overflow-hidden shadow-md max-w-lg">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/K1R0c10mnao?si=Mxwt40ie9TPPOWGp"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
