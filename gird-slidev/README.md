# Gird the Grid на Slidev

Презентация Мирослава Актуганова по кате № 1. Тема iSpring включена обычными файлами в папку theme/. Её можно изменять и коммитить вместе с презентацией. Исходная версия основана на [iSpring Slidev](https://github.com/w1ldhoneyp1e/ispring-slidev-templates).

Готовый PDF — [Gird-the-Grid.pdf](../Gird-the-Grid.pdf). Исходник — [slides.md](slides.md). Нужен Node.js 22.12 или новее.

## Запуск после клонирования

Из корня репозитория выполните

```bash
cd gird-slidev
npm ci
npm run dev -- --port 3030
```

Презентация откроется по http://localhost:3030, заметки — по http://localhost:3030/presenter/.

## Сборка и проверка

- `npm run build` создаёт статический сайт в dist/.
- `npm run export` сохраняет PDF в корне репозитория.
- `npm run check:slides` проверяет слайды запущенного локального сервера, сохраняет снимки и отчёт в .checks/, обновляет отдельные SVG.

Для экспорта и проверки нужен Chromium. При необходимости установите его командой `npx playwright install chromium`. Можно использовать установленный Google Chrome, передав путь

```bash
npm run export -- --executable-path "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm run check:slides
```

Для другого адреса сервера у проверки есть переменная SLIDEV_URL.

Основной исходник — slides.md. Обзорная схема использует классы brand-architecture-diagram темы в компоненте ArchitectureDiagram.vue. Потоки измерений, команд и обновлений используют Mermaid и BrandSequence репозитория.

Для показа диаграмм все связи задаются в исходниках, поэтому размер и подписи можно менять без редактирования картинок.

## Отдельные диаграммы

- [Условный сценарий нагрузки](diagrams/load-scenario.svg)
- [Вариант Citadel](diagrams/citadel.svg)

- [Границы ответственности](diagrams/architecture.svg)
- [Измерение и алерт](diagrams/telemetry.svg)
- [Подтверждённая команда](diagrams/commands.svg)
- [Получение обновления](diagrams/updates.svg)

SVG содержат стили темы и открываются отдельно от Slidev.

В Git входят исходники, lock-файл зависимостей, SVG и итоговый PDF. Папки node_modules/, dist/ и .checks/ исключены из индекса правилами .gitignore.
