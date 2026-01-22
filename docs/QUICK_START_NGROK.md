# 🚀 Быстрый старт с ngrok

## Шаг 1: Установите ngrok

```bash
brew install ngrok
```

Или скачайте с https://ngrok.com/download

## Шаг 2: Запустите

```bash
./start-ngrok.sh
```

Или вручную:

**Терминал 1:**
```bash
python3 -m http.server 8000
```

**Терминал 2:**
```bash
ngrok http 8000
```

## Шаг 3: Скопируйте URL

Ngrok покажет что-то вроде:
```
Forwarding   https://abc123.ngrok-free.app -> http://localhost:8000
```

## Шаг 4: Откройте на iPhone

Просто откройте этот URL в Safari на iPhone (работает из любого города!)

---

## ⚠️ Важно:

- URL меняется при каждом перезапуске ngrok (бесплатный план)
- Для фиксированного URL нужен платный план ngrok ($8/месяц)
- Альтернатива: Cloudflare Tunnel (бесплатно, фиксированный URL)

---

## 🛑 Остановка:

Нажмите `Ctrl+C` в терминале

