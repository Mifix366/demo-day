import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart, Heart, MapPin, Store, Truck, Phone, Mail, Clock, Search, User, Minus, Plus, Trash2, Utensils } from 'lucide-react';

const NqueRestaurant = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [deliveryType, setDeliveryType] = useState('delivery'); // 'delivery' or 'pickup'
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = {
    starters: [
      { id: 1, name: 'Брускетта с томатами', price: 15000, desc: 'Хрустящий хлеб с свежими томатами и базиликом', image: '🍅' },
      { id: 2, name: 'Тартар из лосося', price: 28000, desc: 'Свежий лосось с авокадо и лаймом', image: '🐟' },
      { id: 3, name: 'Карпаччо из говядины', price: 32000, desc: 'Тонко нарезанная говядина с рукколой', image: '🥩' },
      { id: 4, name: 'Сырная тарелка', price: 35000, desc: 'Ассорти из 5 видов премиальных сыров', image: '🧀' },
      { id: 5, name: 'Креветки темпура', price: 38000, desc: 'Хрустящие креветки в кляре с соусом', image: '🍤' },
      { id: 6, name: 'Салат Цезарь', price: 25000, desc: 'Классический салат с курицей и пармезаном', image: '🥗' },
      { id: 7, name: 'Греческий салат', price: 22000, desc: 'Свежие овощи с фетой и маслинами', image: '🥗' },
      { id: 8, name: 'Салат с тунцом', price: 29000, desc: 'Микс салата с тунцом и авокадо', image: '🥗' },
    ],
    mains: [
      { id: 9, name: 'Стейк Рибай', price: 85000, desc: 'Сочный стейк 300г с овощами гриль', image: '🥩' },
      { id: 10, name: 'Лосось на гриле', price: 65000, desc: 'Филе лосося с соусом из белого вина', image: '🐟' },
      { id: 11, name: 'Паста Карбонара', price: 42000, desc: 'Классическая паста с беконом и сливками', image: '🍝' },
      { id: 12, name: 'Ризотто с грибами', price: 38000, desc: 'Кремовое ризотто с белыми грибами', image: '🍚' },
      { id: 13, name: 'Утиная грудка', price: 72000, desc: 'Томленая утка с апельсиновым соусом', image: '🦆' },
      { id: 14, name: 'Морской окунь', price: 68000, desc: 'Запеченный окунь с овощами', image: '🐟' },
      { id: 15, name: 'Говядина Веллингтон', price: 95000, desc: 'Филе в слоеном тесте с паштетом', image: '🥩' },
      { id: 16, name: 'Паста Болоньезе', price: 39000, desc: 'Паста с мясным соусом', image: '🍝' },
      { id: 17, name: 'Паста с морепродуктами', price: 52000, desc: 'Паста с креветками и мидиями', image: '🍝' },
      { id: 18, name: 'Стейк Филе Миньон', price: 92000, desc: 'Нежнейший стейк с трюфельным маслом', image: '🥩' },
      { id: 19, name: 'Баранья нога', price: 78000, desc: 'Томленая баранина с розмарином', image: '🍖' },
      { id: 20, name: 'Куриное филе', price: 45000, desc: 'Запеченное филе с овощами', image: '🍗' },
      { id: 21, name: 'Свиные ребрышки BBQ', price: 58000, desc: 'Ребра в соусе барбекю', image: '🍖' },
      { id: 22, name: 'Лазанья', price: 43000, desc: 'Классическая итальянская лазанья', image: '🍝' },
      { id: 23, name: 'Осьминог на гриле', price: 82000, desc: 'Осьминог с картофелем и айоли', image: '🐙' },
      { id: 24, name: 'Равиоли с рикоттой', price: 41000, desc: 'Домашние равиоли со шпинатом', image: '🍝' },
    ],
    burgers: [
      { id: 25, name: 'Бургер Классик', price: 35000, desc: 'Говяжья котлета, сыр, овощи', image: '🍔' },
      { id: 26, name: 'Чизбургер Делюкс', price: 38000, desc: 'Двойная котлета с тремя видами сыра', image: '🍔' },
      { id: 27, name: 'Бургер с беконом', price: 40000, desc: 'Котлета с хрустящим беконом', image: '🍔' },
      { id: 28, name: 'Куриный бургер', price: 32000, desc: 'Филе курицы с соусом айоли', image: '🍔' },
      { id: 29, name: 'Вегетарианский бургер', price: 30000, desc: 'Котлета из нута с овощами', image: '🍔' },
    ],
    pizza: [
      { id: 30, name: 'Пицца Маргарита', price: 38000, desc: 'Томаты, моцарелла, базилик', image: '🍕' },
      { id: 31, name: 'Пицца Пепперони', price: 42000, desc: 'Острая салями и моцарелла', image: '🍕' },
      { id: 32, name: 'Пицца 4 сыра', price: 45000, desc: 'Микс из четырех сыров', image: '🍕' },
      { id: 33, name: 'Пицца с морепродуктами', price: 52000, desc: 'Креветки, мидии, кальмары', image: '🍕' },
      { id: 34, name: 'Пицца Гавайская', price: 40000, desc: 'Ветчина, ананас, моцарелла', image: '🍕' },
      { id: 35, name: 'Пицца Мясная', price: 48000, desc: 'Говядина, курица, бекон', image: '🍕' },
    ],
    desserts: [
      { id: 36, name: 'Тирамису', price: 22000, desc: 'Классический итальянский десерт', image: '🍰' },
      { id: 37, name: 'Панна Котта', price: 20000, desc: 'Нежный десерт с ягодным соусом', image: '🍮' },
      { id: 38, name: 'Шоколадный фондан', price: 25000, desc: 'Горячий шоколадный кекс с мороженым', image: '🍫' },
      { id: 39, name: 'Чизкейк Нью-Йорк', price: 24000, desc: 'Классический американский чизкейк', image: '🍰' },
      { id: 40, name: 'Крем-брюле', price: 21000, desc: 'Ванильный крем с карамелью', image: '🍮' },
      { id: 41, name: 'Профитроли', price: 23000, desc: 'Заварные пирожные с кремом', image: '🧁' },
      { id: 42, name: 'Штрудель', price: 19000, desc: 'Яблочный штрудель с ванильным соусом', image: '🥐' },
    ],
    drinks: [
      { id: 43, name: 'Эспрессо', price: 8000, desc: 'Крепкий итальянский кофе', image: '☕' },
      { id: 44, name: 'Капучино', price: 12000, desc: 'Кофе с молочной пенкой', image: '☕' },
      { id: 45, name: 'Латте', price: 13000, desc: 'Нежный кофе с молоком', image: '☕' },
      { id: 46, name: 'Американо', price: 10000, desc: 'Классический американо', image: '☕' },
      { id: 47, name: 'Свежевыжатый сок', price: 15000, desc: 'Апельсин, грейпфрут или яблоко', image: '🥤' },
      { id: 48, name: 'Лимонад домашний', price: 14000, desc: 'Освежающий напиток с мятой', image: '🥤' },
      { id: 49, name: 'Смузи ягодный', price: 18000, desc: 'Микс из свежих ягод', image: '🥤' },
      { id: 50, name: 'Мохито', price: 16000, desc: 'Безалкогольный мохито', image: '🍹' },
    ],
  };

  const allItems = [...menuItems.starters, ...menuItems.mains, ...menuItems.burgers, ...menuItems.pizza, ...menuItems.desserts, ...menuItems.drinks];

  const addToCart = (item) => {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
      setCart(cart.map(i => i.id === item.id ? {...i, quantity: i.quantity + 1} : i));
    } else {
      setCart([...cart, {...item, quantity: 1}]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + delta;
        return newQuantity > 0 ? {...item, quantity: newQuantity} : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const toggleFavorite = (item) => {
    if (favorites.find(f => f.id === item.id)) {
      setFavorites(favorites.filter(f => f.id !== item.id));
    } else {
      setFavorites([...favorites, item]);
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const filteredItems = allItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
      (selectedCategory === 'starters' && menuItems.starters.find(i => i.id === item.id)) ||
      (selectedCategory === 'mains' && menuItems.mains.find(i => i.id === item.id)) ||
      (selectedCategory === 'burgers' && menuItems.burgers.find(i => i.id === item.id)) ||
      (selectedCategory === 'pizza' && menuItems.pizza.find(i => i.id === item.id)) ||
      (selectedCategory === 'desserts' && menuItems.desserts.find(i => i.id === item.id)) ||
      (selectedCategory === 'drinks' && menuItems.drinks.find(i => i.id === item.id));
    return matchesSearch && matchesCategory;
  });

  const CartModal = () => (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowCart(false)}>
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-linear-to-r from-purple-600 to-pink-600 text-white">
          <h2 className="text-3xl font-bold">Корзина</h2>
          <button onClick={() => setShowCart(false)} className="hover:bg-white/20 p-2 rounded-full transition">
            <X size={28} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 text-xl">Корзина пуста</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map(item => (
                <div key={item.id} className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl hover:shadow-md transition">
                  <div className="text-5xl">{item.image}</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{item.name}</h3>
                    <p className="text-purple-600 font-semibold">{item.price.toLocaleString()} сум</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => updateQuantity(item.id, -1)} className="w-8 h-8 bg-purple-100 rounded-full hover:bg-purple-200 flex items-center justify-center">
                      <Minus size={16} />
                    </button>
                    <span className="font-bold text-lg w-8 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="w-8 h-8 bg-purple-100 rounded-full hover:bg-purple-200 flex items-center justify-center">
                      <Plus size={16} />
                    </button>
                    <button onClick={() => removeFromCart(item.id)} className="ml-2 text-red-500 hover:bg-red-50 p-2 rounded-full">
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-gray-200 bg-gray-50">
            <div className="mb-4">
              <h3 className="font-bold text-lg mb-3">Способ получения:</h3>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setDeliveryType('delivery')}
                  className={`p-4 rounded-2xl border-2 transition flex flex-col items-center gap-2 ${
                    deliveryType === 'delivery' 
                      ? 'border-purple-600 bg-purple-50 text-purple-600' 
                      : 'border-gray-300 hover:border-purple-300'
                  }`}
                >
                  <Truck size={28} />
                  <span className="font-semibold">Доставка</span>
                </button>
                <button
                  onClick={() => setDeliveryType('pickup')}
                  className={`p-4 rounded-2xl border-2 transition flex flex-col items-center gap-2 ${
                    deliveryType === 'pickup' 
                      ? 'border-purple-600 bg-purple-50 text-purple-600' 
                      : 'border-gray-300 hover:border-purple-300'
                  }`}
                >
                  <Store size={28} />
                  <span className="font-semibold">В ресторане</span>
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center mb-4 text-xl">
              <span className="font-bold">Итого:</span>
              <span className="font-bold text-2xl text-purple-600">{getTotalPrice().toLocaleString()} сум</span>
            </div>

            <button className="w-full bg-linear-to-r from-purple-600 to-pink-600 text-white py-4 rounded-2xl font-bold text-lg hover:shadow-xl transform hover:scale-105 transition">
              Оформить заказ
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const HomePage = () => (
    <div className="min-h-screen">
      <div className="relative h-screen flex items-center justify-center bg-linear-to-br from-purple-900 via-pink-800 to-red-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-64 h-64 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-8xl md:text-9xl font-bold mb-6 tracking-wider" style={{fontFamily: 'serif'}}>
            Nque
          </h1>
          <p className="text-3xl mb-8">Изысканная кухня • Быстрая доставка</p>
          <button 
            onClick={() => setCurrentPage('menu')}
            className="bg-white text-purple-900 px-12 py-5 rounded-full font-bold text-xl hover:bg-purple-100 transform hover:scale-110 transition-all shadow-2xl"
          >
            Заказать сейчас
          </button>
        </div>
      </div>

      <div className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16 text-gray-800">Наши преимущества</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-linear-to-br from-purple-50 to-pink-50 rounded-3xl hover:shadow-2xl transition transform hover:-translate-y-2">
              <div className="text-6xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold mb-3">Быстрая доставка</h3>
              <p className="text-gray-600">Доставим за 30-40 минут</p>
            </div>
            <div className="text-center p-8 bg-linear-to-br from-pink-50 to-purple-50 rounded-3xl hover:shadow-2xl transition transform hover:-translate-y-2">
              <div className="text-6xl mb-4">👨‍🍳</div>
              <h3 className="text-2xl font-bold mb-3">Лучшие повара</h3>
              <p className="text-gray-600">Мастера своего дела</p>
            </div>
            <div className="text-center p-8 bg-linear-to-br from-purple-50 to-pink-50 rounded-3xl hover:shadow-2xl transition transform hover:-translate-y-2">
              <div className="text-6xl mb-4">🌟</div>
              <h3 className="text-2xl font-bold mb-3">Свежие продукты</h3>
              <p className="text-gray-600">Ежедневные поставки</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const MenuPage = () => (
    <div className="min-h-screen pt-24 pb-12 px-4 bg-linear-to-b from-purple-50 to-white">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-6xl font-bold text-center mb-6 bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Меню</h1>
        <p className="text-center text-gray-600 mb-12 text-xl">Выберите любимые блюда</p>

        <div className="mb-8">
          <div className="relative max-w-2xl mx-auto mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={24} />
            <input
              type="text"
              placeholder="Поиск блюд..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-14 pr-4 py-4 rounded-full border-2 border-purple-200 focus:border-purple-500 outline-none text-lg"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {[
              { id: 'all', label: 'Все', emoji: '🍽️' },
              { id: 'starters', label: 'Закуски', emoji: '🥗' },
              { id: 'mains', label: 'Основные', emoji: '🍖' },
              { id: 'burgers', label: 'Бургеры', emoji: '🍔' },
              { id: 'pizza', label: 'Пицца', emoji: '🍕' },
              { id: 'desserts', label: 'Десерты', emoji: '🍰' },
              { id: 'drinks', label: 'Напитки', emoji: '☕' },
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-3 rounded-full font-semibold transition transform hover:scale-105 ${
                  selectedCategory === cat.id
                    ? 'bg-linear-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-purple-300'
                }`}
              >
                <span className="mr-2">{cat.emoji}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2 border-2 border-transparent hover:border-purple-300">
              <div className="bg-linear-to-br from-purple-100 to-pink-100 h-40 flex items-center justify-center text-7xl">
                {item.image}
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-800 flex-1">{item.name}</h3>
                  <button 
                    onClick={() => toggleFavorite(item)}
                    className={`ml-2 transition transform hover:scale-110 ${
                      favorites.find(f => f.id === item.id) ? 'text-red-500' : 'text-gray-400'
                    }`}
                  >
                    <Heart size={24} fill={favorites.find(f => f.id === item.id) ? 'currentColor' : 'none'} />
                  </button>
                </div>
                <p className="text-gray-600 mb-4 text-sm">{item.desc}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {item.price.toLocaleString()} сум
                  </span>
                  <button 
                    onClick={() => addToCart(item)}
                    className="bg-linear-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition flex items-center gap-2"
                  >
                    <ShoppingCart size={18} />
                    В корзину
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-500">Ничего не найдено</p>
          </div>
        )}
      </div>
    </div>
  );

  const ContactPage = () => (
    <div className="min-h-screen pt-24 pb-12 px-4 bg-linear-to-b from-purple-50 to-white">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-6xl font-bold text-center mb-6 bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Контакты</h1>
        <p className="text-center text-gray-600 mb-12 text-xl">Мы всегда рады вас видеть</p>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition">
            <MapPin className="w-12 h-12 text-purple-600 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Адрес</h3>
            <p className="text-gray-600 text-lg">г. Ташкент, ул. Амира Темура 15</p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition">
            <Phone className="w-12 h-12 text-purple-600 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Телефон</h3>
            <p className="text-gray-600 text-lg">+998 71 123-45-67</p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition">
            <Mail className="w-12 h-12 text-purple-600 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Email</h3>
            <p className="text-gray-600 text-lg">info@nque.uz</p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition">
            <Clock className="w-12 h-12 text-purple-600 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Часы работы</h3>
            <p className="text-gray-600 text-lg">Пн-Вс: 10:00 - 23:00</p>
          </div>
        </div>

        <div className="bg-linear-to-r from-purple-600 to-pink-600 p-12 rounded-3xl text-white text-center shadow-2xl">
          <h2 className="text-4xl font-bold mb-6">Забронировать столик</h2>
          <p className="text-xl mb-8 text-purple-100">Звоните нам или пишите в WhatsApp</p>
          <button className="bg-white text-purple-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transform hover:scale-110 transition shadow-xl">
            +998 71 123-45-67
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-xl' : 'bg-white/95 backdrop-blur-sm'}`}>
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 
              className="text-4xl font-bold bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent cursor-pointer"
              onClick={() => setCurrentPage('home')}
              style={{fontFamily: 'serif'}}
            >
              Nque
            </h1>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              {[
                { id: 'home', label: 'Главная', icon: Store },
                { id: 'menu', label: 'Меню', icon: Utensils },
                { id: 'favorites', label: 'Избранное', icon: Heart },
                { id: 'contact', label: 'Контакты', icon: MapPin }
              ].map(item => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentPage(item.id)}
                    className={`flex items-center gap-2 font-semibold text-lg transition-all hover:scale-105 ${
                      currentPage === item.id 
                        ? 'text-purple-600' 
                        : 'text-gray-700 hover:text-purple-600'
                    }`}
                  >
                    <Icon size={20} />
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center gap-4">
              <button className="hidden md:flex items-center gap-2 text-gray-700 hover:text-purple-600 transition">
                <User size={24} />
              </button>
              
              <button 
                onClick={() => setCurrentPage('favorites')}
                className="relative text-gray-700 hover:text-purple-600 transition"
              >
                <Heart size={24} fill={favorites.length > 0 ? 'currentColor' : 'none'} />
                {favorites.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {favorites.length}
                  </span>
                )}
              </button>

              <button 
                onClick={() => setShowCart(true)}
                className="relative bg-linear-to-r from-purple-600 to-pink-600 text-white p-3 rounded-full hover:shadow-lg transition transform hover:scale-105"
              >
                <ShoppingCart size={24} />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold">
                    {cart.length}
                  </span>
                )}
              </button>

              <button 
                className="lg:hidden text-gray-700"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="lg:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
              {[
                { id: 'home', label: 'Главная' },
                { id: 'menu', label: 'Меню' },
                { id: 'favorites', label: 'Избранное' },
                { id: 'contact', label: 'Контакты' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => { setCurrentPage(item.id); setMenuOpen(false); }}
                  className={`block w-full text-left px-4 py-3 rounded-xl mb-2 transition ${
                    currentPage === item.id 
                      ? 'bg-linear-to-r from-purple-600 to-pink-600 text-white font-bold' 
                      : 'text-gray-700 hover:bg-purple-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Pages */}
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'menu' && <MenuPage />}
      {currentPage === 'favorites' && (
        <div className="min-h-screen pt-24 pb-12 px-4 bg-linear-to-b from-pink-50 to-white">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-6xl font-bold text-center mb-6 bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Избранное</h1>
            <p className="text-center text-gray-600 mb-12 text-xl">Ваши любимые блюда</p>

            {favorites.length === 0 ? (
              <div className="text-center py-20">
                <Heart size={80} className="mx-auto text-gray-300 mb-6" />
                <p className="text-2xl text-gray-500 mb-4">Нет избранных блюд</p>
                <button 
                  onClick={() => setCurrentPage('menu')}
                  className="bg-linear-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition"
                >
                  Перейти в меню
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favorites.map(item => (
                  <div key={item.id} className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2">
                    <div className="bg-linear-to-br from-purple-100 to-pink-100 h-40 flex items-center justify-center text-7xl">
                      {item.image}
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-bold text-gray-800 flex-1">{item.name}</h3>
                        <button 
                          onClick={() => toggleFavorite(item)}
                          className="ml-2 text-red-500 transition transform hover:scale-110"
                        >
                          <Heart size={24} fill="currentColor" />
                        </button>
                      </div>
                      <p className="text-gray-600 mb-4 text-sm">{item.desc}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                          {item.price.toLocaleString()} сум
                        </span>
                        <button 
                          onClick={() => addToCart(item)}
                          className="bg-linear-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition"
                        >
                          В корзину
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {currentPage === 'contact' && <ContactPage />}

      {/* Cart Modal */}
      {showCart && <CartModal />}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Nque</h3>
              <p className="text-gray-400">Лучший ресторан в городе с изысканной кухней и уютной атмосферой.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Контакты</h4>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center gap-2">
                  <Phone size={16} />
                  <span>+998 90 123 45 67</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={16} />
                  <span>info@nque.uz</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  <span>Ташкент, ул. Навои 1</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Время работы</h4>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  <span>Пн-Вс: 10:00 - 23:00</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Следите за нами</h4>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-white transition">Instagram</a>
                <a href="#" className="text-gray-400 hover:text-white transition">Facebook</a>
                <a href="#" className="text-gray-400 hover:text-white transition">Telegram</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Nque Restaurant. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default NqueRestaurant;