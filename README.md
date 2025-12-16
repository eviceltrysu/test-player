# Тестовое задание

## Сборка и запуск:

#### Голая nodejs:

- Установка зависимостей: `npm i`
- Сборка: `npm run build`
- Запуск собранного приложения: `npm run preview`
- Перейти по ссылке: `http://localhost:4004/example/index.html`

#### Docker вручную:

- Сборка образа: `docker build -t player-app .`
- Запуск: `docker run -p 8080:80 player-app`
- Перейти по ссылке: `http://localhost:8080`

#### Docker make:

- Сборка образа: `make build`
- Запуск: `make start`
- Перейти по ссылке: `http://localhost:8080`
