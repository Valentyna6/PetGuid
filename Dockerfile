# 1. базовий образ з Node.js
FROM node:18-alpine

# 2. Робоча директорія 
WORKDIR /app

# 3. Копіюю package.json і package-lock.json
COPY package*.json ./

# 4. Встановлюємо залежності
RUN npm install

# 5. Копіюємо весь проект
COPY . .

# 6. Збираємо React-додаток
RUN npm run build

# 7. Встановлюємо сервер для статики
RUN npm install -g serve

# 8. Відкриваємо порт
EXPOSE 3000

# 9. Запуск програми
CMD ["serve", "-s", "dist", "-l", "3000"]
