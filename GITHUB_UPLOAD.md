# Как загрузить проект на GitHub (без командной строки)

Эта инструкция не требует токена, `git` или установки программ — всё делается в браузере на сайте github.com.

## Шаг 1. Создайте репозиторий

1. Зайдите на [github.com](https://github.com) под своим аккаунтом.
2. Нажмите зелёную кнопку **New** (или **+** в правом верхнем углу → **New repository**).
3. Заполните поля:
   - **Repository name**: `dessert-menu-planner`
   - **Description** (необязательно): `Планировщик десертного меню из ваших продуктов с расчётом калорий`
   - Выберите **Public** (для GitHub Pages на бесплатном аккаунте репозиторий должен быть публичным)
   - Не ставьте галочку «Add a README file» (README уже есть у нас в проекте)
4. Нажмите **Create repository**.

## Шаг 2. Загрузите файлы

1. На странице только что созданного репозитория нажмите ссылку **uploading an existing file**.
2. Перетащите (drag-and-drop) в окно браузера все 4 файла из папки `dessert-menu`:
   - `index.html`
   - `style.css`
   - `script.js`
   - `README.md`
3. Внизу страницы в поле commit message можно написать: `Add dessert menu planner web app`
4. Нажмите **Commit changes**.

## Шаг 3. Включите GitHub Pages

1. В репозитории откройте вкладку **Settings**.
2. В левом меню выберите **Pages**.
3. В разделе **Build and deployment → Source** выберите **Deploy from a branch**.
4. В разделе **Branch** выберите `main` и папку `/ (root)`, нажмите **Save**.
5. Если репозиторий приватный и вы не видите этот раздел активным — сначала сделайте его публичным: **Settings → General → Danger Zone → Change repository visibility → Make public**.
6. Подождите 1–2 минуты и обновите страницу — вверху появится зелёная ссылка вида:

   ```
   https://<ваш-логин>.github.io/dessert-menu-planner/
   ```

Это и есть адрес вашего опубликованного сайта.

## Файлы для загрузки

Все файлы находятся здесь:
`C:\Users\User\Desktop\GrowVibeProjects\dessert-menu\`
