# LONGMAN MEDIA CO. — практическая работа №4

**Шалумов Антон Александрович, ТКБО-05-25.** Дисциплина: «Программная верстка в дизайне».

## Основа и назначение
Учебный одностраничный сайт креативного агентства. Вёрстка заново адаптирована по публичному превью макета [Dark Media Agency](https://figmatemplify.net/component/dark-media-agency-landing-page-free-figma-template/). [Оригинальный макет Figma](https://www.figma.com/design/6TgcmqTllb5FusxGTFhxv5/Media-Website-Landing-Page---Figma-Template?node-id=0-1). Редактируемый файл не был доступен; точное попиксельное соответствие не подтверждено. Тексты и локальные SVG — учебная адаптация, отзывы и показатели условные. Отдельный завершённый проект ПР3 Шалумова не предоставлялся; первый коммит содержит реконструированную основу.

## Запуск
Открыть `index.html` в браузере или папку `web-project` в VS Code. Для HTTP-проверки из папки проекта: `python -m http.server 8000`, затем открыть `http://localhost:8000`. Внешних зависимостей нет.

## Компоненты
- `initMenu()` — меню Services (один пункт), мобильное меню, закрытие по Esc, ссылке и клику вне шапки.
- `initTabs()` — портфолио по направлениям; стрелки, Home и End, aria-selected.
- `initAccordion()` — FAQ с одним открытым ответом, aria-expanded.
- `initSlider()` — циклические отзывы, кнопки назад/вперёд, счётчик.
- `initModal()` — dialog / showModal / close, крестик, Esc, фон, возврат фокуса.
- `initForm()` — preventDefault, trim, checked, проверка email, сообщения и повторное заполнение. Отправки на сервер нет.
- `initCookies()` — локальное запоминание закрытия уведомления. Трекеров нет.

HTML5, CSS3 (Flexbox, Grid, переменные, media queries, focus-visible), чистый JavaScript, Git. Изображения SVG лежат в `images/`; все пути относительные. Поддержка prefers-reduced-motion.

## Публикация

- [Сайт на GitHub Pages](https://arimv66.github.io/longman-media/)
- [Исходный код](https://github.com/arimv66/longman-media)

## Проверка

См. `TESTS.md`: 8 ширин от 320 до 1440 px. Браузерная среда ограничивала навигацию, поэтому тесты выполнялись с подстановкой локального CSS, JS и SVG; файловые пути и ARIA проверены отдельно. В локальных тестах для проверки сохранения согласия использовалась имитация хранилища.
