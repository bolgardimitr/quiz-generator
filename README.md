# 🎯 Квиз-генератор: Кто ты из...

Интерактивное веб-приложение для детей 6-14 лет, где они проходят тесты и узнают "кто они из" разных вселенных (Minecraft, Roblox, Disney, Hogwarts). После прохождения получают красивую карточку-результат для соцсетей.

## ✨ Особенности

- 🎮 4 уникальных квиза с разными темами
- 🎨 Красивый анимированный интерфейс
- 📱 Адаптивный дизайн для мобильных устройств
- 🖼️ Генерация картинки результата для шеринга
- 🎉 Конфетти и анимации при показе результата
- 💾 Сохранение истории результатов

## 🚀 Технологии

- **React 18** + **TypeScript**
- **Tailwind CSS** для стилей
- **Framer Motion** для анимаций
- **HTML2Canvas** для генерации картинок
- **React Router** для навигации
- **Vite** как сборщик

## 📦 Установка

1. Убедитесь, что у вас установлен [Node.js](https://nodejs.org/) (версия 18+)

2. Установите зависимости:
```bash
npm install
```

3. Запустите dev-сервер:
```bash
npm run dev
```

4. Откройте в браузере: http://localhost:5173

## 🏗️ Сборка для продакшена

```bash
npm run build
```

Собранные файлы будут в папке `dist/`.

## 🚀 Деплой на Vercel

Проект настроен для автоматического деплоя на Vercel:

1. Перейдите на [vercel.com](https://vercel.com) и войдите через GitHub
2. Нажмите "Add New Project"
3. Выберите репозиторий `bolgardimitr/quiz-generator`
4. Vercel автоматически определит настройки:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. Нажмите "Deploy"

После деплоя ваше приложение будет доступно по адресу `https://quiz-generator.vercel.app` (или вашему кастомному домену).

### Автоматический деплой

После настройки каждый push в ветку `main` будет автоматически запускать новый деплой.

## 📂 Структура проекта

```
src/
├── components/
│   ├── ui/           # UI компоненты (Button, Card, ProgressBar)
│   ├── quiz/         # Компоненты квиза (QuizCard, QuestionCard, ResultCard)
│   └── layout/       # Layout компоненты (Header, Footer)
├── data/
│   ├── quizzes/      # Данные квизов (minecraft, roblox, disney, hogwarts)
│   └── types.ts      # TypeScript типы
├── hooks/            # React хуки (useQuiz)
├── utils/            # Утилиты (calculateResult, generateShareImage)
├── pages/            # Страницы (HomePage, QuizPage, ResultPage)
├── App.tsx           # Главный компонент
└── main.tsx          # Точка входа
```

## 🎮 Доступные квизы

1. **Minecraft** - Узнай кто ты: Steve, Alex, Creeper, Enderman или Wolf
2. **Roblox** - Узнай свой архетип: Builderman, Noob, Bacon Hair, Guest или Pro Player
3. **Disney** - Какая ты принцесса: Эльза, Рапунцель, Моана, Белль или Мулан
4. **Hogwarts** - На какой факультет ты попадёшь: Гриффиндор, Слизерин, Когтевран или Пуффендуй

## 🎨 Добавление нового квиза

1. Создайте файл в `src/data/quizzes/your-quiz.ts`
2. Экспортируйте объект типа `Quiz` с вопросами и персонажами
3. Добавьте квиз в `src/data/quizzes/index.ts`

## 📝 Лицензия

MIT

## 👨‍💻 Разработка

Сделано с ❤️ для детей

