import React, { useState } from "react";
import { FaEnvelope, FaLock, FaUser } from "react-icons/fa";
import "./login.css";


export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      console.log("Login submitted");
    } else {
      console.log("Register submitted");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>{isLogin ? "Вхід" : "Реєстрація"}</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          {/* EMAIL */}
          <div className="form-group">
            <span className="icon">
              <FaEnvelope />
            </span>
            <input
              type="email"
              placeholder="Електронна пошта"
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="form-group">
            <span className="icon">
              <FaLock />
            </span>
            <input
              type="password"
              placeholder="Пароль"
              required
            />
          </div>

          {/* EXTRA FIELDS FOR REGISTER */}
          {!isLogin && (
            <>
              <div className="form-group">
                <span className="icon">
                  <FaUser />
                </span>
                <input
                  type="text"
                  placeholder="Ваше ім’я"
                  required
                />
              </div>
              <div className="form-group">
                <span className="icon">
                  <FaLock />
                </span>
                <input
                  type="password"
                  placeholder="Повторіть пароль"
                  required
                />
              </div>
            </>
          )}

          <button type="submit" className="auth-btn">
            {isLogin ? "Увійти" : "Зареєструватися"}
          </button>
        </form>

        <p className="switch-text">
          {isLogin ? "Ще не маєте акаунта?" : "Вже є акаунт?"}{" "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="switch-btn"
          >
            {isLogin ? "Зареєструватися" : "Увійти"}
          </button>
        </p>
      </div>
    </div>
  );
}
