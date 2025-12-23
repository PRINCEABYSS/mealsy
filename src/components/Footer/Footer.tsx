import React from 'react'
import logo from '../../assets/img2/Group (4).png'
import telegram from '../../assets/img2/telegram.png'
import whatsapp from '../../assets/img2/Frame 654.png'

function Footer() {
  return (
    <footer className="bg-[#DFF2D3] mt-20">
      <div className="max-w-[1200px] mx-auto px-5 py-14 grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* ЛОГО (ОТДЕЛЬНО) */}
        <div>
          <img
            src={logo}
            alt="mealsy"
            className="mb-6 cursor-pointer hover:opacity-80 transition"
          />
        </div>

        {/* ПРИСОЕДИНЯЙТЕСЬ */}
        <div>
          <h4 className="font-semibold mb-4">
            Присоединяйтесь
          </h4>

          <p className="mb-3 text-sm">
            Наши социальные сети:
          </p>

          <div className="flex gap-3 mb-6">
            <img
              src={telegram}
              alt="telegram"
              className="w-9 h-9 cursor-pointer hover:scale-110 hover:drop-shadow-[0_0_8px_#6BBF59] transition"
            />
            <img
              src={whatsapp}
              alt="whatsapp"
              className="w-9 h-9 cursor-pointer hover:scale-110 hover:drop-shadow-[0_0_8px_#6BBF59] transition"
            />
          </div>

          <p className="mb-2 text-sm">
            Подпишитесь на рассылку:
          </p>

          <input
            type="email"
            placeholder="Ваш Email"
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-3 outline-none focus:border-[#6BBF59]"
          />

          <button className="w-full bg-[#6BBF59] text-white py-2 rounded-md hover:bg-[#58a94b] hover:shadow-[0_0_15px_#6BBF59] transition">
            Подписаться
          </button>
        </div>

        {/* НАХОДИТЕ */}
        <div>
          <h4 className="font-semibold mb-4">
            Находите
          </h4>

          <ul className="space-y-2 text-gray-700">
            {['Главная', 'Рецепты', 'Справочник', 'Мой профиль'].map(item => (
              <li
                key={item}
                className="cursor-pointer hover:text-[#6BBF59] transition"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* ОБРАТНАЯ СВЯЗЬ */}
        <div>
          <h4 className="font-semibold mb-4">
            Обратная связь
          </h4>

          <p className="text-sm text-gray-700 mb-3 leading-relaxed">
            Помогите нам стать лучше! Оставьте
            свои пожелания по улучшению сервиса.
            Мы стараемся для вас!
          </p>

          <span className="text-[#6BBF59] font-medium cursor-pointer hover:underline hover:text-[#58a94b] transition">
            Напишите нам
          </span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
