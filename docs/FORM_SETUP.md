# Настройка формы обратной связи

## Текущее состояние
Форма сейчас сохраняет данные в localStorage браузера (для тестирования). Чтобы увидеть заявки:
1. Откройте консоль браузера (F12 → Console)
2. Введите: `JSON.parse(localStorage.getItem('formSubmissions'))`

## Вариант 1: EmailJS (РЕКОМЕНДУЕТСЯ - самый простой)

### Шаги настройки:

1. **Зарегистрируйтесь на EmailJS:**
   - Перейдите на https://www.emailjs.com/
   - Создайте бесплатный аккаунт (до 200 писем/месяц бесплатно)

2. **Настройте Email Service:**
   - В панели управления перейдите в "Email Services"
   - Нажмите "Add New Service"
   - Выберите ваш email провайдер (Gmail, Outlook и т.д.)
   - Следуйте инструкциям для подключения

3. **Создайте Email Template:**
   - Перейдите в "Email Templates"
   - Нажмите "Create New Template"
   - Используйте этот шаблон:
   ```
   Subject: New Service Request from {{from_name}}
   
   Service Type: {{service_type}}
   Name: {{from_name}}
   Phone: {{from_phone}}
   Message: {{message}}
   ```

4. **Получите ваши ключи:**
   - Перейдите в "Account" → "General"
   - Скопируйте "Public Key"

5. **Обновите script.js:**
   - Найдите строки с комментариями `// Uncomment and configure...`
   - Раскомментируйте код EmailJS
   - Замените:
     - `YOUR_PUBLIC_KEY` на ваш Public Key
     - `YOUR_SERVICE_ID` на ID вашего Email Service
     - `YOUR_TEMPLATE_ID` на ID вашего Email Template
     - `your-email@example.com` на ваш реальный email

6. **Удалите временный код:**
   - Удалите блок с `localStorage` (строки с комментарием `// TEMPORARY`)

## Вариант 2: Google Forms

1. Создайте Google Form с полями:
   - Service Type
   - Name
   - Phone
   - Message

2. Откройте форму в режиме просмотра
3. Скопируйте URL формы
4. Найдите ID формы в URL (между `/d/e/` и `/formResponse`)
5. В script.js раскомментируйте блок "Option 2: Send to Google Forms"
6. Замените `YOUR_GOOGLE_FORM_ID` на ID вашей формы
7. Замените `entry.XXXXXXX` на реальные ID полей формы (можно найти в HTML формы)

## Вариант 3: Свой Backend API

1. Создайте API endpoint на вашем сервере
2. В script.js раскомментируйте блок "Option 3: Send to your own backend API"
3. Замените `https://your-api-endpoint.com/api/contact` на ваш реальный URL

## Проверка работы

После настройки:
1. Заполните форму на сайте
2. Отправьте заявку
3. Проверьте, что данные приходят (в email, Google Forms или ваш API)

