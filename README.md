# Zemazap — каталог автозапчастей

Покупатель ищет деталь по артикулу или модели автомобиля, добавляет её в корзину и отправляет заявку. Менеджер видит заявку в Django. В демокаталоге 12 деталей, оплата отключена.

![Главная страница Zemazap с поиском запчастей](docs/storefront.png)

## Запуск на Windows

Понадобятся Python 3.14 и Node.js 24 с npm. В PowerShell из корня проекта запустите сервер каталога.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend/requirements.txt
.\.venv\Scripts\python.exe backend/manage.py migrate
.\.venv\Scripts\python.exe backend/manage.py seed_demo
.\.venv\Scripts\python.exe backend/manage.py bootstrap_roles
.\.venv\Scripts\python.exe backend/manage.py runserver 127.0.0.1:8000
```

Во втором терминале откройте ту же папку и запустите витрину.

```powershell
npm ci
npm run dev
```

Откройте [витрину](http://127.0.0.1:3000), введите артикул `ZP-SRV-3500` и добавьте масляный фильтр в корзину. Для просмотра заявок создайте пользователя командой `.\.venv\Scripts\python.exe backend/manage.py createsuperuser` и войдите в [админку](http://127.0.0.1:8000/admin/).

## Код и проверки

Маршруты витрины находятся в `app/`, компоненты и клиент API в `src/`. Каталог, заявки и складской учёт реализованы в `backend/apps/` на Django REST Framework. При локальном запуске Django сам создаёт файл SQLite.

```powershell
Push-Location backend
..\.venv\Scripts\python.exe manage.py test
Pop-Location
npm run typecheck
npm run build
npm run e2e:install
npm run e2e
```

Playwright запускает тестовую витрину на порту 3100 и API на порту 8100. Для каждого прогона создаётся отдельная база с демотоварами.
