import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./home.css";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-gray-600 min-h-screen flex flex-col">
      {/* HEADER */}
      <header className="site">
        <div className="inner">
          <div className="header-left">
            <img src="/Logo.svg" alt="Logo" />
          </div>

          <div className="header-right" role="menubar">
            <button className="lang">UA</button>
            <button className="icon">🐾</button>

            {/* 👤 go to /login */}
            <Link to="/login" className="icon">
              👤
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="icon"
            >
              ⋮
            </button>

            {menuOpen && (
              <div className="header-menu">
                <a href="#services">Послуги</a>
                <a href="#shops">Магазини</a>
                <a href="#vets">Ветеринари</a>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* About US hero*/}
      <section className="hero container">
        <div>
          <h1>
            Шукаєте щось для вашого улюбленця?
          </h1>
          <p>
            <p> Ми – <strong>PetGuide</strong> — ваш надійний помічник у світі турботи про улюбленців. Тут Ви знайдете перевірених 
            грумерів, ветеринарів, зоомагазини та всі необхідні сервіси для здоров’я, догляду і щасливого життя вашого пухнастика.
            </p>

            <p>З нами пошук потрібних послуг та товарів стає простим і зручним: одним кліком Ви отримуєте доступ до всього, 
            що потрібно вашому улюбленцю — від консультацій ветеринара до улюблених ласощів. Ми робимо турботу про тварин легкою 
            та приємною для вас.
            </p>
          </p>
        </div>
        <div className="image-block">
          <img src="/mainpic.jpg" alt="Pets" />
        </div>
      </section>

        <section className="search-map-section">
        <div className="search-map-inner">
            {/* SEARCH */}
            <div className="search-bar">
            <select>
                <option>Що Ви шукаєте?</option>
                <option>Грумер</option>
                <option>Ветеринар</option>
                <option>Зоомагазин</option>
            </select>
            <select>
                <option>Який у Вас улюбленець?</option>
                <option>Кіт</option>
                <option>Собака</option>
                <option>Інший</option>
            </select>
            <button className="search-btn"> Пошук</button>
            </div>

            {/* MAP */}
            <div className="map-container">
            <img src="/map.png" alt="mapPic" className="map-img" />
            </div>
        </div>
        </section>


       {/* WHY US */}
      <section className="why-us">
        <h2>Чому ми?</h2>
        <p className="subtitle">
          Ми створили PetGuide, щоб кожен власник улюбленця міг швидко знайти
          надійні сервіси, товари та допомогу для своїх пухнастиків.
        </p>
        <div className="why-grid">
          <div className="why-card">
            <h3>🐾 Зручність</h3>
            <p>
              Усі сервіси та магазини в одному місці – більше не потрібно
              витрачати час на пошук.
            </p>
          </div>
          <div className="why-card">
            <h3>💜 Надійність</h3>
            <p>
              Ми співпрацюємо лише з перевіреними партнерами, яким можна
              довіряти.
            </p>
          </div>
          <div className="why-card">
            <h3>⚡ Швидкість</h3>
            <p>
              Знайдіть потрібну послугу чи товар для вашого улюбленця за кілька
              кліків.
            </p>
          </div>
        </div>
      </section>

       {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          {/* logo */}
          <div className="footer-logo">
            <img src="/Logo.svg" alt="Logo" className="footer-logo-img" />
          </div>

          {/* navigation */}
          <nav className="footer-nav">
            <a href="#services">Послуги</a>
            <a href="#shops">Магазини</a>
            <a href="#vets">Ветеринари</a>
          </nav>

          {/* contacts */}
          <div className="footer-contacts">
            <a href="mailto:example@gmail.com">example@gmail.com</a>
            <a href="tel:+380991112233">+38 (099) 111-22-33</a>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} PetGuide. Усі права захищені.
        </div>
      </footer>
    </div>
  );
}
