export default function SetMenu() {
  const menus = [
    {
      title: "早期再次來店特典",
      img: "https://silk-beauty.shop/wp-content/uploads/2023/09/journal-791286_1280-300x200.jpg",
      desc: "3個月內再次來店，主要服務項目 10％OFF（￥4,500～）",
      price: null,
      link: {
        url: "https://silk-beauty.shop/d/",
        text: "一般選單請點此"
      }
    },
    {
      title: "真・酸性自然直髮燙＋剪髮",
      img: "https://silk-beauty.shop/wp-content/uploads/2023/09/スクリーンショット-2023-09-04-200134-228x300.png",
      desc: "以 pH5.5 以下的【真酸性】不傷髮質打造直髮♪\n柔順且具有彈性的自然素髮美人♪",
      price: "￥21,900"
    },
    {
      title: "碳酸泉+自然由來成分 94％ 全染+剪髮＋Hahonico護髮",
      img: "https://silk-beauty.shop/wp-content/uploads/2023/09/silkパーマ-197x300.jpg",
      desc: "給享受灰白染的女性們“想要體驗更多色彩的您，頭皮與頭髮的光澤與潤澤。並使用專用頭皮保護劑進行頭皮護理♪”",
      price: "￥21,900"
    },
    {
      title: "剪髮",
      img: "https://silk-beauty.shop/wp-content/uploads/2023/09/スクリーンショット-2023-09-04-200200-220x300.png",
      desc: "為每位顧客提供量身訂做的專屬髮型♪",
      price: "￥6,600"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 tracking-wider">
          SET MENU
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {menus.map((menu, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col items-center p-6 text-center transition-transform hover:-translate-y-1 duration-300">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 h-14 flex items-center justify-center border-b-2 border-gold pb-2 px-4 w-full">
                {menu.title}
              </h3>

              <img
                src={menu.img}
                alt={menu.title}
                className="w-full max-w-[240px] h-48 object-cover rounded shadow-sm mb-6"
              />

              <div className="text-gray-600 space-y-3 flex-grow flex flex-col justify-between">
                <p className="whitespace-pre-line">{menu.desc}</p>

                {menu.price && (
                  <p className="text-xl font-bold text-gold mt-4">{menu.price}</p>
                )}

                {menu.link && (
                  <a
                    href={menu.link.url}
                    className="mt-4 inline-block text-gold font-medium hover:underline transition-all"
                  >
                    {menu.link.text}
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
