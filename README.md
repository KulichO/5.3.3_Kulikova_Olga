# Frontend Vacancies

SPA-приложение для просмотра вакансий Frontend-разработчика

## Возможности

- загрузка списка вакансий с внешнего API
- поиск по должности или названию компании
- фильтрация по ключевым навыкам
- переключение между городами: Москва и Санкт-Петербург
- пагинация результатов
- отдельная страница вакансии
- страница "Обо мне"
- обработка несуществующих маршрутов через `404`
- синхронизация части фильтров с query-параметрами URL

## Стек

- `React 19`
- `TypeScript`
- `Vite`
- `Redux Toolkit`
- `React Redux`
- `React Router DOM`
- `Mantine`
- `ky`
- `Vitest`
- `Testing Library`

## Запуск проекта

### Установка зависимостей

```bash
npm install
```

### Запуск в режиме разработки

```bash
npm run dev
```

### Сборка проекта

```bash
npm run build
```

### Предпросмотр production-сборки

```bash
npm run preview
```

## Тесты

Запуск тестов в watch-режиме:

```bash
npm run test
```

Разовый запуск тестов:

```bash
npm run test:run
```

## Дополнительно

- проект покрыт тестами (Vitest, Testing Library)
- данные о вакансиях загружаются с `HeadHunter API`:

`https://api.hh.ru/vacancies`
