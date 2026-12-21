# СИЛАПОЛИЯ — сервер онлайн-игры

Этот каталог содержит отдельный API Worker. Основной сайт `silapolia` не меняется до проверки API.

## Файлы
- `worker.js` — Cloudflare Worker API.
- `schema.sql` — схема D1.

## Подключение
В Cloudflare Worker `silapolia-api` уже должен быть добавлен D1 binding:
- Variable name: `DB`
- Database: `silapolia-db`

В D1 Console выполнить весь файл `schema.sql`.
В редакторе кода Worker заменить Hello World содержимым `worker.js`, затем Deploy.

## API
- `POST /api/rooms` — создать комнату. Возвращает код и секрет организатора.
- `POST /api/join` — присоединиться: `{ "code": "...", "name": "..." }`.
- `POST /api/{CODE}/start` — начать игру, заголовок `X-Host-Token`.
- `POST /api/{CODE}/end` — завершить игру, заголовок `X-Host-Token`.
- `POST /api/{CODE}/draw` — получить карту: `{ "category": "priv|sanc|epoch|vip" }`, авторизация `Bearer playerToken`.
- `GET /api/{CODE}/state` — список участников и только личные карты авторизованного игрока.
- `POST /api/{CODE}/cards/{ID}/status` — `{ "active": true|false }`, авторизация `Bearer playerToken`.

Секреты организатора и игроков возвращаются только при создании комнаты/входе. В базе хранятся их SHA-256 хеши. Выданная карта закрепляется уникальным ограничением БД за комнатой и категорией.
