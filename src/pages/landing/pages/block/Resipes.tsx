import React from 'react'
import pasta from '../../../../assets/img2/pngegg 1.png' 

function Block6() {
  return (
    <section className="max-w-[1200px] mx-auto px-5 py-20">
      <div className="relative border-2 border-[#2F80ED] rounded-xl p-12 flex items-center justify-between overflow-hidden">

        {/* ЛЕВАЯ ЧАСТЬ */}
        <div className="max-w-[520px]">
          <h3 className="text-2xl font-bold mb-6">
            Каждую неделю подборка новых
            рецептов у вас на почте!
          </h3>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Ваше имя"
              className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-[#7AC143]"
            />

            <input
              type="email"
              placeholder="Ваш Email"
              className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-[#7AC143]"
            />

            <label className="flex items-start gap-3 text-sm text-gray-600">
              <input type="checkbox" className="mt-1" />
              <span>
                Я подтверждаю согласие на{' '}
                <span className="text-[#7AC143] cursor-pointer">
                  обработку персональных данных
                </span>
              </span>
            </label>

            <button className="bg-[#6BBF59] text-white px-10 py-3 rounded-lg font-medium hover:bg-[#5cad4d] transition">
              Подписаться
            </button>
          </div>
        </div>

        {/* ПРАВАЯ КАРТИНКА */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden md:block">
          <img
            src={pasta}
            alt="pasta"
            className="max-w-[420px]"
          />
        </div>
      </div>
    </section>
  )
}

export default Block6
