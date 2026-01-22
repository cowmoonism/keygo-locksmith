# KeyGo Locksmith Service Website

Профессиональный сайт для мобильного сервиса слесарных работ KeyGo Locksmith Service.

## Структура проекта

```
/
├── index.html              # Главная страница
├── privacy-policy.html     # Политика конфиденциальности
├── terms-of-use.html       # Условия использования
├── css/
│   └── styles.css         # Стили сайта
├── js/
│   └── script.js          # JavaScript логика (формы, интерактивность)
├── images/
│   ├── logo.jpg           # Логотип компании
│   ├── key.png            # Favicon (иконка сайта)
│   ├── call-icon.svg      # Иконка звонка
│   ├── whatsapp-icon.svg  # Иконка WhatsApp
│   ├── carLogos/          # Логотипы автомобильных брендов
│   │   ├── bmw-logo.svg
│   │   ├── mercedes-logo.svg
│   │   ├── audi-logo.svg
│   │   └── ... (другие бренды)
│   └── ... (другие изображения)
├── works/                 # Фотографии выполненных работ
│   ├── bmw_key.jpeg
│   ├── ignition.jpeg
│   └── rekey.jpeg
├── docs/                  # Документация
│   ├── FORM_SETUP.md
│   ├── GOOGLE_FORMS_SETUP.md
│   ├── QUICK_SETUP.md
│   └── ...
├── start-server.sh        # Скрипт для запуска локального сервера
└── start-ngrok.sh         # Скрипт для запуска ngrok туннеля

```

## Быстрый старт

### Локальный запуск

```bash
./start-server.sh
```

Сайт будет доступен по адресу: `http://localhost:8000`

### Запуск с ngrok (для тестирования извне)

```bash
./start-ngrok.sh
```

## Развертывание

Для развертывания на хостинге просто загрузите все файлы на сервер, сохраняя структуру папок.

**Важно:** Убедитесь, что:
- Все пути к файлам в HTML корректны
- `index.html` находится в корневой директории
- Структура папок `css/`, `js/`, `images/` сохранена

## Технологии

- HTML5
- CSS3
- Vanilla JavaScript
- Google Forms (для обработки заявок)

## Контакты

- **Телефон:** +1 (206) 410-4130
- **WhatsApp:** +1 (206) 746-8990
- **Email:** info@keygolocksmith.com
- **Адрес:** 9009 W MALL DR APT 2411, EVERETT, WA, 98208

## Лицензия

© 2026 GOKEY LLC. Все права защищены.
