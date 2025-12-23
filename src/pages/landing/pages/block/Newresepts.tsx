import React, { useState } from 'react'

import applekr from "../../../../assets/img2/Mask group.png";
import yagodnym from '../../../../assets/img2/Mask group (1).png'
import kokosovym from '../../../../assets/img2/Mask group (2).png'
import tykvenno from '../../../../assets/img2/Mask group (3).png'
import pechenie from '../../../../assets/img2/Mask group (4).png'
import solennoe from '../../../../assets/img2/image 12.png'
import malynovoe from '../../../../assets/img2/Mask group (5).png'
import lymonyi from '../../../../assets/img2/Mask group (6).png'

import mynyty from '../../../../assets/img2/40 мин.png'
import favorit from '../../../../assets/img2/Component 5.png'
import saves from '../../../../assets/img2/Component 3.png'

import img1 from '../../../../assets/img2/Гулаб Джамун.jpg'
import img2 from '../../../../assets/img2/каштановые кинтоны.jpg'
import img3 from '../../../../assets/img2/Пахлава.jpg'
import img4 from '../../../../assets/img2/Пудинг(Замок).jpg'
import img5 from '../../../../assets/img2/Сопапийяс.jpg'
import img6 from '../../../../assets/img2/Тирамису.jpg'
import img7 from '../../../../assets/img2/фруктовый салат.jpg'
import img8 from '../../../../assets/img2/Чуррос.jpg'


const baseRecipes = [
  { img: applekr, title: 'Яблочная крошка в стакане' },
  { img: yagodnym, title: 'Вафли с ягодным вареньем' },
  { img: kokosovym, title: 'Кокосовый рисовый пудинг\nс манговым соусом' },
  { img: tykvenno, title: 'Безглютеновые тыквенно-\nчерничные блинчики' },
  { img: pechenie, title: 'Печенье с арахисовым\nмаслом и шоколадной\nкрошкой без муки' },
  { img: solennoe, title: 'Соленое шоколадное\nпеченье с карамелью' },
  { img: malynovoe, title: 'Малиновые кексы с\nрасплавленным шоколадом' },
  { img: lymonyi, title: 'Лимонный пирог с\nчерникой' },
]

const extraRecipes = [
  { img: img1, title: 'маленькие жареные во фритюре шарики из сухого молока ' },
  { img: img2, title: 'готовятся из сладкой пасты ямса и каштанов' },
  { img: img3, title: 'многослойный пирог из тончайшего слоёного теста с начинкой из измельченных орехов' },
  { img: img4, title: 'сладкая основа с клубничным джемом, политым сверху соусом' },
  { img: img5, title: 'жареные во фритюре лепёшки или пончики из теста' },
  { img: img6, title: 'десерт из нежного печенья' },
  { img: img7, title: 'смесь из разнообразных свежих фруктов, измельчённых на небольшие кусочки' },
  { img: img8, title: 'палочки или петли из сладкого заварного теста,' },
]

function Block3() {
  const [showAll, setShowAll] = useState(false)

  const visibleRecipes = showAll
    ? [...baseRecipes, ...extraRecipes]
    : baseRecipes

  return (
    <section className="max-w-[1200px] mx-auto px-5 py-16">
      <h2 className="text-3xl font-bold mb-10">
        Новые рецепты
      </h2>

      <div className="grid grid-cols-4 gap-8">
        {visibleRecipes.map((item, i) => (
          <div
            key={i}
            className="group flex flex-col transition-transform duration-500 hover:-translate-y-3"
          >
            <div className="relative rounded-2xl overflow-hidden">

              {/* НЕОНОВОЕ СВЕЧЕНИЕ */}
              <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#7AC143] to-lime-300 blur-2xl opacity-40" />
              </div>

              {/* КАРТИНКА */}
              <img
                src={item.img}
                alt={item.title}
                className="relative z-10 w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* SAVE */}
              <img
                src={saves}
                alt=""
                className="absolute top-3 right-3 z-20 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 drop-shadow-[0_0_12px_#7AC143]"
              />

              {/* НИЖНЯЯ ПАНЕЛЬ */}
              <div className="absolute bottom-3 left-3 right-3 z-20 flex justify-between items-center text-white text-sm opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                <div className="flex items-center gap-1">
                  <img
                    src={favorit}
                    alt=""
                    className="drop-shadow-[0_0_10px_#7AC143]"
                  />
                  <span>222</span>
                </div>

                <div className="flex items-center gap-1">
                  <img src={mynyty} alt="" />
                </div>
              </div>
            </div>

            {/* НАЗВАНИЕ */}
            <p className="mt-3 text-sm leading-relaxed whitespace-pre-line transition-colors duration-300 group-hover:text-[#7AC143]">
              {item.title}
            </p>
          </div>
        ))}
      </div>

      {/* КНОПКИ */}
      <div className="flex justify-center mt-14 gap-6">
        {!showAll && (
          <button
            onClick={() => setShowAll(true)}
            className="relative overflow-hidden bg-[#7AC143] text-white px-10 py-3 rounded-lg text-base transition-all duration-500 hover:scale-105 hover:shadow-[0_0_30px_#7AC143]"
          >
            <span className="relative z-10">
              Смотреть все рецепты
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-700" />
          </button>
        )}

        {showAll && (
          <button
            onClick={() => setShowAll(false)}
            className="relative overflow-hidden bg-[#7AC143] text-white px-10 py-3 rounded-lg text-base transition-all duration-500 hover:scale-105 hover:shadow-[0_0_30px_#7AC143]"
          >
            Скрыть
          </button>
        )}
      </div>
    </section>
  )
}

export default Block3
