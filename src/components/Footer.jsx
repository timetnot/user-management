import React from 'react';

const Footer = () => {
  const footerLinks = [
    'Информация', 'Пользователи', 'Реклама', 'Условия', 
    'Политика Конфиденциальности', 'Поддержка', 'Клиенты', 
    'Настройки Куки', 'Главная'
  ];

  return (
    <footer className="mt-16 py-8 border-t border-gray-800">
      <div className="flex flex-wrap justify-center gap-8 text-sm">
        {footerLinks.map((link, index) => (
          <a
            key={index}
            href="#"
            className="text-gray-400 hover:text-orange-500 transition-colors"
          >
            {link}
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
