import React from 'react'
import rus from '../../assets/img/Mask group (7).png'
import asia from '../../assets/img/Rectangle 13.png'
import brit from '../../assets/img/Rectangle 14.png'
import china from '../../assets/img/Mask group (8).png'
import france from '../../assets/img/Mask group (9).png'
import germany from '../../assets/img/Mask group (10).png'
import greece from '../../assets/img/Mask group (11).png'
import india from '../../assets/img/Mask group (12).png'
import italia from '../../assets/img/Mask group (13).png'
import spanish from '../../assets/img/Mask group (14).png'
import japan from '../../assets/img/Mask group (15).png'
import mexican from '../../assets/img/Mask group (16).png'
import turkey from '../../assets/img/Mask group (17).png'

function RecipesCatalog() {
  return (
    <section className="max-w-[1200px] mx-auto px-5 py-16">
      {/* ХЛЕБНЫЕ КРОШКИ */}
      <div className="text-sm text-gray-400 mb-6">
        Главная <span className="mx-1">/</span>
        <span className="text-gray-700">Каталог рецептов</span>
      </div>

      {/* ЗАГОЛОВОК + СТРЕЛКИ */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold">
          Каталог рецептов
        </h1>

        <div className="flex gap-4">
          <button className="text-[#7AC143] text-2xl hover:scale-110 transition">
            ←
          </button>
          <button className="text-[#7AC143] text-2xl hover:scale-110 transition">
            →
          </button>
        </div>
      </div>

      {/* ФИЛЬТРЫ */}
      <div className="mb-8">
        <h2 className="text-lg font-medium mb-4">Дополнительные фильтры</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Тип питания */}
          <div className="space-y-2">
            <h3 className="font-medium">Тип питания</h3>
            {[
              'Диабетические рецепты',
              'Низкокалорийные рецепты',
              'ПП-рецепты',
              'Сыроедение',
              'Безглютеновые рецепты'
            ].map((item, i) => (
              <div key={i} className="flex items-center">
                <input type="radio" id={`type-${i}`} name="food-type" className="mr-2" />
                <label htmlFor={`type-${i}`} className="text-sm cursor-pointer">{item}</label>
              </div>
            ))}
            <button className="text-[#7AC143] text-sm hover:underline">Смотреть все</button>
          </div>

          {/* Категории блюд */}
          <div className="space-y-2">
            <h3 className="font-medium">Категории блюд</h3>
            {[
              'Блины, оладьи, сырники',
              'Соусы и заправки',
              'Каши',
              'Бутерброды',
              'Пельмени и вареники'
            ].map((item, i) => (
              <div key={i} className="flex items-center">
                <input type="radio" id={`category-${i}`} name="dish-category" className="mr-2" />
                <label htmlFor={`category-${i}`} className="text-sm cursor-pointer">{item}</label>
              </div>
            ))}
            <button className="text-[#7AC143] text-sm hover:underline">Смотреть все</button>
          </div>

          {/* Время приема */}
          <div className="space-y-2">
            <h3 className="font-medium">Время приема</h3>
            {[
              'Бранч',
              'Завтрак',
              'Ланч',
              'Обед',
              'Перекус'
            ].map((item, i) => (
              <div key={i} className="flex items-center">
                <input type="checkbox" id={`meal-time-${i}`} className="mr-2" />
                <label htmlFor={`meal-time-${i}`} className="text-sm cursor-pointer">{item}</label>
              </div>
            ))}
            <button className="text-[#7AC143] text-sm hover:underline">Смотреть все</button>
          </div>

          {/* Время приготовления */}
          <div className="space-y-2">
            <h3 className="font-medium">Время приготовления</h3>
            {[
              'До 15 минут',
              'До 30 минут',
              'До 60 минут',
              'Более 1 часа'
            ].map((item, i) => (
              <div key={i} className="flex items-center">
                <input type="checkbox" id={`cook-time-${i}`} className="mr-2" />
                <label htmlFor={`cook-time-${i}`} className="text-sm cursor-pointer">{item}</label>
              </div>
            ))}
          </div>

        </div>

        {/* Событие и Способ приготовления - второй ряд фильтров */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          
          {/* Событие */}
          <div className="space-y-2">
            <h3 className="font-medium">Событие</h3>
            {[
              '23 февраля',
              '8 марта',
              'Барбекю',
              'Вечеринка',
              'День рождения'
            ].map((item, i) => (
              <div key={i} className="flex items-center">
                <input type="checkbox" id={`event-${i}`} className="mr-2" />
                <label htmlFor={`event-${i}`} className="text-sm cursor-pointer">{item}</label>
              </div>
            ))}
            <button className="text-[#7AC143] text-sm hover:underline">Смотреть все</button>
          </div>

          {/* Способ приготовления */}
          <div className="space-y-2">
            <h3 className="font-medium">Способ приготовления</h3>
            {[
              'Гриль, мангал',
              'Взбитое',
              'Замораженное, охлаждённое',
              'Варённое, тушёное',
              'Запечённое'
            ].map((item, i) => (
              <div key={i} className="flex items-center">
                <input type="checkbox" id={`method-${i}`} className="mr-2" />
                <label htmlFor={`method-${i}`} className="text-sm cursor-pointer">{item}</label>
              </div>
            ))}
            <button className="text-[#7AC143] text-sm hover:underline">Смотреть все</button>
          </div>

          {/* Сортировка */}
          <div className="space-y-2">
            <h3 className="font-medium">Сортировка</h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm block mb-1">Сортировать по:</label>
                <select className="w-full border rounded p-2 text-sm">
                  <option>Кухне</option>
                  <option>Азиатская кухня</option>
                  <option>Британская кухня</option>
                  <option>Китайская кухня</option>
                  <option>Французская кухня</option>
                  <option>Немецкая кухня</option>
                  <option>Греческая кухня</option>
                  <option>Индийская кухня</option>
                  <option>Итальянская кухня</option>
                  <option>Испанская кухня</option>
                  <option>Японская кухня</option>
                  <option>Мексиканская кухня</option>
                  <option>Турецкая кухня</option>
                </select>
              </div>
              <div>
                <label className="text-sm block mb-1">Сортировать по:</label>
                <select className="w-full border rounded p-2 text-sm">
                  <option>По дате</option>
                  <option>По количеству лайков</option>
                  <option>По калориям</option>
                  <option>По добавлению в избранное</option>
                </select>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* КАРТОЧКИ КУХОНЬ */}
      <div className="mb-10">
        <h2 className="text-lg font-medium mb-4">Выберите кухню</h2>
        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
          {[
            { img: rus, title: 'Русская\nкухня' },
            { img: asia, title: 'Азиатская\nкухня' },
            { img: brit, title: 'Британская\nкухня' },
            { img: china, title: 'Китайская\nкухня' },
            { img: france, title: 'Французская\nкухня' },
            { img: germany, title: 'Немецкая\nкухня' },
            { img: greece, title: 'Греческая\nкухня' },
            { img: india, title: 'Индийская\nкухня' },
            { img: italia, title: 'Итальянская\nкухня'},
            { img: spanish, title: 'Испанская\nкухня'},
            { img: japan, title: 'Японская\nкухня'},
            { img: mexican, title: 'Мексиканская\nкухня'},
            { img: turkey, title: 'Турецкая\nкухня'}
          ].map((item, i) => (
            <div
              key={i}
              className="min-w-[130px] group cursor-pointer"
            >
              <div className="w-[130px] h-[130px] rounded-xl overflow-hidden mb-2">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <p className="text-sm text-center whitespace-pre-line group-hover:text-[#7AC143] transition">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* РЕЦЕПТЫ */}
      <div>
        <h2 className="text-lg font-medium mb-4">Популярные рецепты</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { time: '22', cookTime: '40 мин', title: 'Яблочная крошка в стакане' },
            { time: '222', cookTime: '40 мин', title: 'Печенье с арахисовым маслом и шоколадной крошкой без муки' },
            { time: '222', cookTime: '40 мин', title: 'Соленое шоколадное печенье с карамелью' },
            { time: '22', cookTime: '40 мин', title: 'Малиновые кексы с расплавленным шоколадом' },
            { time: '222', cookTime: '40 мин', title: 'Кокосовый рисовый пудинг с манговым соусом' },
            { time: '32', cookTime: '40 мин', title: 'Вафли с ягодным вареньем' }
          ].map((recipe, i) => (
            <div key={i} className="border rounded-lg p-4 hover:shadow-md transition">
              <div className="flex justify-between text-sm text-gray-500 mb-2">
                <span>{recipe.time} мин</span>
                <span>{recipe.cookTime}</span>
              </div>
              <h3 className="font-medium">{recipe.title}</h3>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}

export default RecipesCatalog