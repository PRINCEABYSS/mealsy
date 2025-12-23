import React, { useState } from 'react'
import milk from '../../../../assets/img2/Frame 544.png'
import egg from '../../../../assets/img2/Frame 545.png'
import onion from '../../../../assets/img2/Frame 546.png'
import fish from '../../../../assets/img2/Frame 547.png'
import alcogol from '../../../../assets/img2/Frame 549.png'
import meat from '../../../../assets/img2/Frame 551.png'

const excludedItemsData = [
  { name: 'МОЛОКО', icon: milk },
  { name: 'ЯЙЦА', icon: egg },
  { name: 'ЛУК', icon: onion },
  { name: 'СВИНИНА', icon: meat },
  { name: 'РЫБА', icon: fish },
  { name: 'АЛКОГОЛЬ', icon: alcogol }
]

const Block1: React.FC = () => {
  const [ingredientInput, setIngredientInput] = useState('')
  const [ingredients, setIngredients] = useState<string[]>([])
  const [extra, setExtra] = useState<number | null>(null)
  const [time, setTime] = useState(30)
  const [excluded, setExcluded] = useState<string[]>([])

  const addIngredient = () => {
    if (ingredientInput.trim() && ingredients.length < 7) {
      setIngredients(prev => [...prev, ingredientInput])
      setIngredientInput('')
    }
  }

  const toggleExclude = (name: string) => {
    setExcluded(prev =>
      prev.includes(name) ? prev.filter(i => i !== name) : [...prev, name]
    )
  }

  return (
    <section className="pt-[100px] pb-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">

        {/* Заголовок */}
        <h1 className="text-[32px] font-bold mb-2">Конструктор рецептов</h1>
        <p className="text-gray-600 max-w-3xl mb-10">
          Выберите продукты, которые есть в вашем холодильнике. Конструктор рецептов
          подберёт рецепты на основе ваших ингредиентов. Максимальное количество продуктов — 7.
        </p>

        {/* ОСНОВНАЯ СЕТКА */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* ================= ЛЕВАЯ КОЛОНКА ================= */}
          <div className="space-y-10">

            {/* Инпут ингредиентов */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <p className="font-semibold mb-4">Введите имеющиеся продукты:</p>

              <div className="flex items-center border rounded-lg px-4 py-3">
                <input
                  value={ingredientInput}
                  onChange={e => setIngredientInput(e.target.value)}
                  className="flex-1 outline-none"
                  placeholder="+ Ингредиент"
                />
                <button
                  onClick={addIngredient}
                  className="text-green-600 font-semibold"
                >
                  +
                </button>
              </div>

              {ingredients.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {ingredients.map((item, i) => (
                    <span
                      key={i}
                      className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Доп ингредиенты */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <p className="font-semibold mb-3 flex items-center gap-2">
                Включить дополнительные ингредиенты?
                <span className="w-4 h-4 bg-green-500 text-white rounded-full text-xs flex items-center justify-center">
                  ?
                </span>
              </p>

              <div className="flex gap-3 mb-3">
                {[1, 2, 3, 4, 5].map(n => (
                  <button
                    key={n}
                    onClick={() => setExtra(n)}
                    className={`w-10 h-10 rounded-full font-semibold
                      ${extra === n
                        ? 'bg-green-500 text-white'
                        : 'bg-green-100'
                      }`}
                  >
                    {n}
                  </button>
                ))}
              </div>

              <p className="text-xs text-green-600">
                Специи, соусы, сиропы и зелень не являются основными ингредиентами
              </p>
            </div>

          </div>

          {/* ================= ПРАВАЯ КОЛОНКА ================= */}
          <div className="space-y-10">

            {/* Время приготовления */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <p className="font-semibold mb-6">Время приготовления:</p>

              <input
                type="range"
                min={20}
                max={90}
                step={10}
                value={time}
                onChange={e => setTime(+e.target.value)}
                className="w-full accent-green-500"
              />

              <div className="flex justify-between text-sm mt-3 text-gray-500">
                <span>до 20 минут</span>
                <span>до 30 минут</span>
                <span>до 60 минут</span>
                <span>более 1 часа</span>
              </div>
            </div>

            {/* Исключить */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <p className="font-semibold mb-6">Исключить из рецепта:</p>

              <div className="flex flex-wrap gap-6">
                {excludedItemsData.map(item => (
                  <div
                    key={item.name}
                    onClick={() => toggleExclude(item.name)}
                    className="cursor-pointer flex flex-col items-center gap-2"
                  >
                    <div
                      className={`w-20 h-20 rounded-full flex items-center justify-center
                        ${excluded.includes(item.name)
                          ? 'bg-green-300'
                          : 'bg-green-100'
                        }`}
                    >
                      <img src={item.icon} className="w-10 h-10" />
                    </div>
                    <span className="text-xs font-semibold">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Кнопки */}
            <div className="bg-white rounded-2xl p-8 shadow-sm flex gap-4 justify-end">
              <button className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold">
                Применить
              </button>
              <button className="border px-8 py-3 rounded-lg font-semibold">
                Очистить всё
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Block1
