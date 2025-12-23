import React, { useState, useEffect } from 'react'
import { Search, User, ShoppingCart, Menu, X } from 'lucide-react'
import logo from '../../assets/img2/Group (4).png'

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY

      setIsVisible(!(currentScrollY > lastScrollY && currentScrollY > 80))
      setIsScrolled(currentScrollY > 10)
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', controlNavbar)
    return () => window.removeEventListener('scroll', controlNavbar)
  }, [lastScrollY])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300
      ${isVisible ? 'translate-y-0' : '-translate-y-full'}
      ${isScrolled ? 'shadow-sm' : 'border-b border-gray-100'}`}
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-12">

          {/* ЛЕВАЯ ЧАСТЬ */}
          <div className="flex items-center space-x-6">
            <a href="/" className="flex items-center">
              <img src={logo} alt="Mealsy" className="h-6 w-auto" />
            </a>

            <nav className="hidden md:flex items-center space-x-6">
              <a
                href="/recipes"
                className="text-gray-800 font-medium text-[14px] hover:text-green-600"
              >
                Рецепты
              </a>
              <a
                href="/guide"
                className="text-gray-800 font-medium text-[14px] hover:text-green-600"
              >
                Справочник
              </a>
            </nav>
          </div>

          {/* ПРАВАЯ ЧАСТЬ */}
          <div className="flex items-center space-x-4">

            {/* Поиск */}
            <div className="hidden lg:flex items-center bg-gray-50 rounded-lg px-3 py-1.5 w-[320px]">
              <Search className="w-4 h-4 text-gray-500 mr-2" />
              <input
                type="text"
                placeholder="Поиск рецептов"
                className="bg-transparent w-full text-sm outline-none"
              />
            </div>

            {/* Кнопки */}
            <button className="hidden md:flex items-center gap-2 px-4 py-1.5 bg-green-500 text-white rounded-lg text-sm font-medium">
              <ShoppingCart className="w-4 h-4" />
              Выйти
            </button>

            <button className="p-1 rounded-full hover:bg-gray-100">
              <User className="w-4 h-4 text-gray-600" />
            </button>

            <button
              className="md:hidden p-1"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Мобильное меню */}
        {isMenuOpen && (
          <div className="md:hidden border-t py-3">
            <a className="block py-2 text-sm">Рецепты</a>
            <a className="block py-2 text-sm">Справочник</a>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
