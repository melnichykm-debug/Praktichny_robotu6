# Практична робота №6 — Робота з файлами у Node.js

Проєкт реалізує роботу з файлами у Node.js без Express та інших фреймворків.
Використовується тільки нативний модуль `fs/promises` та нативний HTTP-сервер.

## Мета

Закріпити навички роботи з файлами у Node.js:

- читання файлу;
- запис у файл;
- оновлення файлу;
- видалення файлу.

## Структура

```text
practice-6-file-system/
├─ data/
│  └─ example.txt
├─ src/
│  ├─ fileService.js
│  └─ httpUtils.js
├─ delete_file.js
├─ package.json
├─ read_file.js
├─ README.md
├─ server.js
├─ update_file.js
└─ write_file.js
```

## Запуск

```bash
npm start
```

або

```bash
node server.js
```

Сервер запускається на порту `3000`.

## Перевірка окремих вправ

### 6.1 Читання файлу

```bash
node read_file.js
```

HTTP-запит:

```bash
curl "http://127.0.0.1:3000/read?fileName=example.txt"
```

### 6.2 Запис у файл

```bash
node write_file.js
```

HTTP-запит:

```bash
curl -X POST "http://127.0.0.1:3000/write?fileName=test.txt" -d "Hello file"
```

### 6.3 Оновлення файлу

```bash
node update_file.js
```

HTTP-запит:

```bash
curl -X PUT "http://127.0.0.1:3000/update?fileName=test.txt" -d " Updated text"
```

### 6.4 Видалення файлу

```bash
node delete_file.js
```

HTTP-запит:

```bash
curl -X DELETE "http://127.0.0.1:3000/delete?fileName=test.txt"
```

## Примітка

Усі файли створюються, читаються, оновлюються та видаляються тільки в папці `data`.
Це зроблено для безпечної роботи з файловою системою.
