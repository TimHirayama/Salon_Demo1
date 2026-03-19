export default function Features() {
  const features = [
    {
      title: "諮詢與說明",
      img: "https://silk-beauty.shop/wp-content/uploads/2023/09/IMG_4212-200x300.jpeg",
      desc: [
        "蒞臨來店時，會請您填寫諮詢表單。",
        "接著我們會詢問幾個問題，進行詳細的諮詢。",
        "若對施術過程有任何疑問，請不要客氣隨時發問。"
      ]
    },
    {
      title: "完全預約制的私人空間",
      img: "https://silk-beauty.shop/wp-content/uploads/2023/09/IMG_0100-300x200.jpeg",
      desc: [
        "為了能專注於每一位顧客的髮質，我們採取完全預約制。",
        "預約僅受理「下次來店預約」、「LINE」及「HotPepper Beauty」網路預約。",
        "（恕不接受電話預約）"
      ]
    },
    {
      title: "頭髮護理諮詢",
      img: "https://silk-beauty.shop/wp-content/uploads/2023/09/PXL_20230315_1019046372-300x300.jpg",
      desc: [
        "SILK 的工作人員皆取得頭髮護理必備的「洗髮精侍酒師」資格。",
        "如有需要，我們也會提供關於洗髮精、飲食及營養方面的建議。",
        "若您有任何頭髮的煩惱，歡迎隨時與我們諮詢。",
        "SILK 的商品也可透過網路購買☟"
      ],
      link: {
        url: "https://hair-desiners-silk.square.site/",
        text: "線上購買 SILK 產品"
      }
    },
    {
      title: "引出您的魅力。",
      img: "https://silk-beauty.shop/wp-content/uploads/2023/09/IMG_9253-215x300.jpg",
      desc: [
        "以剪髮為基礎，結合燙髮、染髮、直髮，協助您展現最迷人的一面。",
        "透過頭皮 SPA 維護頭皮健康，並使用護髮產品打造柔順易整理的秀髮。"
      ]
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 tracking-wider">
          SILK 的特色與服務介紹
        </h2>

        <div className="space-y-16">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`flex flex-col md:flex-row items-center gap-8 ${
                idx % 2 !== 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="w-full md:w-1/2 flex justify-center">
                <img
                  src={feature.img}
                  alt={feature.title}
                  className="rounded-lg shadow-md max-h-80 object-cover"
                />
              </div>
              <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left space-y-4">
                <h3 className="text-xl font-semibold text-gray-800 border-b-2 border-gold pb-2 inline-block">
                  {feature.title}
                </h3>
                <div className="text-gray-600 space-y-3">
                  {feature.desc.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {feature.link && (
                  <a
                    href={feature.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block px-6 py-3 bg-gold text-white font-medium rounded hover:bg-opacity-90 transition-colors shadow-sm"
                  >
                    {feature.link.text}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
