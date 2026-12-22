<div align="center">

<img src="assets/logo.png" alt="FemmeSoule Pet" width="128" />

# FemmeSoule Pet

<h3>Кастомный питомец FemmeSoule для Google Antigravity: нативная боковая панель, плавающий Desktop Pet, живые реакции на агента, кольца квот и контекста (CTX), таймер и автоязык EN / RU</h3>

**Персонаж FemmeSoule** · **Боковая панель** · **Плавающий Desktop Pet** · **Тема UI для Antigravity (Dark &amp; Light)** · **Кольца квот, CTX и таймера** · **Автоязык EN / RU**

🇺🇸 [English](README.md) · 🇷🇺 **Русский**

![Node.js](https://img.shields.io/badge/Node.js-22.12%2B-339933?style=flat-square&logo=node.js&logoColor=white)
![Electron](https://img.shields.io/badge/Electron-45-47848F?style=flat-square&logo=electron&logoColor=white)
![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-5B8DEF?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-F472B6?style=flat-square)

[Возможности](#возможности) · [Видео и скриншоты](#видео-и-скриншоты) · [Темы оформления](#темы-оформления) · [Быстрый старт](#быстрый-старт) · [Архитектура](#архитектура)

</div>

---

<table>
<tr>
<td>

**FemmeSoule Pet** — кастомный плагин-компаньон с **FemmeSoule** для **Google Antigravity**, созданный на базе оригинального репозитория [OrangeOrcaDraws/gemini-chan-antigravity-pet](https://github.com/OrangeOrcaDraws/gemini-chan-antigravity-pet). Объединяет нативную боковую панель и прозрачного **Electron Desktop Pet** поверх всех окон: питомец реагирует на хуки агента в реальном времени, показывает 5-часовые и недельные квоты моделей, детализирует заполнение контекста (CTX), считает API-эквивалент и экономию кэша, а также автоматически выбирает **русский** или **английский** язык по локали системы.

</td>
</tr>
</table>

## Стек

| Слой | Технология | Роль | Подробности |
| :--- | :--- | :--- | :--- |
| **Плагин и хуки** | Node.js 22+ ESM | Мост хуков Antigravity и sidecar | Ноль внешних зависимостей (`hooks.json`, `plugin.json`) |
| **Боковая панель** | HTML / CSS / Vanilla JS | Нативный интерфейс sidecar | Сцена FemmeSoule, карточка CTX, API-эквивалент, квоты |
| **Оверлей рабочего стола** | Electron 45 | Плавающий прозрачный Desktop Pet | Прозрачный hit-test, перетаскивание питомца и колец |
| **Локализация** | Встроенный EN / RU i18n | Автоопределение локали ОС и браузера | `Авто (Система)` · `English` · `Русский` в настройках |

## Возможности

- **Персонаж FemmeSoule и живые реакции** — Анимированные WebM-позы (`idle`, `dangling`, `done`) с резервными PNG-кадрами, поглаживание по клику, физика перетаскивания, интерактивные игрушки (дразнилка с пером и клубок ниток), кастомная готически-неоновая рамка сцены, облачка реплик/мыслей/сердечек и тексты на русском и английском.
- **Тема оформления в комплекте (`femmesoule-theme/`)** — Парная тема **FemmeSoule Theme** (тёмная и светлая) для Google Antigravity в оттенках обсидианово-сливового, сакуры и серебра с анимированными SVG-обоями для Home и Chat. Устанавливается автоматически вместе с питомцем.
- **Боковая панель + плавающий Desktop Pet** — Работает прямо в боковой панели Google Antigravity и запускает прозрачный оверлей поверх всех окон с независимым позиционированием элементов и 5 масштабами (`60%`–`140%`).
- **Кольца квоты, контекста (CTX) и таймера** — Пристыкованные или свободные виджеты на рабочем столе: 5-часовые и недельные лимиты моделей (Gemini и Claude/GPT), процент/токены контекста, кэш-хит и встроенный фокус-таймер со звуковым сигналом.
- **Трекер API-эквивалента** — Считает оценочную стоимость текущего чата и цикла по прайсу API, а также экономию от попаданий в кэш по локальным транскриптам.
- **Автоматическое определение языка (EN / RU)** — При первом запуске определяет локаль ОС/браузера (`ru*` → Русский, Европа и остальной мир → English) с возможностью ручного выбора `Авто (Система)` / `English` / `Русский` в настройках и контекстном меню Desktop Pet.
- **Единый локальный конфиг** — Боковая панель и Desktop Pet синхронизируются через один атомарный файл настроек (`~/.antigravity-femmesoule-pet/unified-config.json`) с файловой блокировкой.

## Видео и скриншоты

### Видео-обзор

<p align="center">
  <a href="docs/images/FemmeSoule-Pet-Showcase-v2.mp4">
    <img src="docs/images/femmesoule-showcase.webp" width="860" alt="Анимированный обзор FemmeSoule Pet — нажмите для просмотра полного MP4 1080p со звуком" />
  </a>
  <br />
  <sub>
    ▶ <a href="docs/images/FemmeSoule-Pet-Showcase-v2.mp4"><b>Смотреть / скачать полное видео 1080p со звуком (40 сек)</b></a> — боковая панель, готические облачка, Desktop Pet, кольца и тема FemmeSoule
  </sub>
</p>

### Desktop Pet и тема FemmeSoule

<p align="center">
  <img src="docs/images/femmesoule-desktop.jpg" width="860" alt="Плавающий FemmeSoule Desktop Pet с кольцами таймера, CTX и квоты поверх обоев темы FemmeSoule" />
  <br />
  <sub><b>Плавающий Desktop Pet</b> с кольцами таймера, контекста (CTX) и квоты поверх встроенной темы <code>femmesoule-dark</code></sub>
</p>

### Нативная боковая панель

<table>
<tr>
<td align="center" width="260">
  <img src="docs/images/femmesoule-sidebar.jpg" width="230" alt="Нативная боковая панель FemmeSoule Pet с готически-неоновой рамкой, карточкой Context, API-эквивалентом и лимитами моделей" />
</td>
<td valign="middle">

**Всё в одной нативной панели Antigravity:**

- **Готически-неоновая сцена питомца** — Розово-фиолетовая градиентная рамка с рожками, кружевным гребнем и искрами, живые анимации, поглаживания и компактный статус (`Auto · Idle`).
- **Карточка контекста (CTX)** — Текущее заполнение окна, число токенов, кэш-хит последнего запроса, свободный запас и разбивка по сообщениям, ответам, вызовам инструментов и системе.
- **API-эквивалент** — Переключатель `Auto` / `Gemini` / `Claude/GPT` с оценкой стоимости текущего чата и цикла, а также экономией от кэша.
- **Квоты моделей** — Недельный и 5-часовой лимиты с обратным отсчётом до сброса, индикатором темпа и привязкой к кольцу на рабочем столе.

</td>
</tr>
</table>

## Темы оформления

### Тема интерфейса Antigravity (`femmesoule-theme/`)

В репозиторий добавлена парная тема **FemmeSoule Theme** (`femmesoule-dark` и `femmesoule-light`) в готической обсидианово-сливовой, розовой и серебристой палитре с анимированными SVG-обоями для главного экрана и чата. Установщик автоматически копирует её в `~/.gemini/config/plugins/femmesoule-theme` (передайте `--no-theme`, чтобы пропустить установку темы).

### Палитры боковой панели

Переключайте палитру боковой панели в **Настройки → Боковая панель → Цветовая тема**:

| Тема | Режим | Описание |
| :--- | :--- | :--- |
| **Авто · как в теме** | Автоматически | Подстраивается под активную тему Google Antigravity |
| **Google** | Встроенная | Фирменные синие и чистые акценты Google |
| **Системная (Native)** | Встроенная | Минималистичные поверхности в стиле ОС |
| **Аврора (Aurora)** | Встроенная | Холодное бирюзово-фиолетовое свечение |
| **Сакура (Sakura)** | Встроенная | Нежные розовые акценты |
| **Carbon (06 C)** | Элемент | Тёмная высококонтрастная графитовая тема |
| **Neon (10 Ne)** | Элемент | Яркие неоновые акценты на тёмном фоне |
| **Helium (02 He)** | Элемент | Лёгкие воздушные пастельные тона |

## Быстрый старт

### 1. Установка в Google Antigravity

Требуется **Node.js 22.12+**.

**Windows (PowerShell):**
```powershell
git clone https://github.com/beerluvvv/femmesoule-antigravity-pet.git
cd femmesoule-antigravity-pet
.\scripts\install.ps1
```

**macOS / Linux:**
```bash
git clone https://github.com/beerluvvv/femmesoule-antigravity-pet.git
cd femmesoule-antigravity-pet
./scripts/install.sh
```

Установщик поставит оба плагина — **`femmesoule-pet`** и **`femmesoule-theme`** — в `~/.gemini/config/plugins/`. Если тема не нужна, добавьте флаг `--no-theme`. После перезапуска Antigravity выберите **FemmeSoule** в настройках темы.

### 2. Запуск плавающего Desktop Pet

Установите зависимости Electron в папке `desktop/` и запустите оверлей:

```bash
cd desktop
npm install
cd ..
npm run desktop
```

После установки `desktop/node_modules` оверлей можно включать и выключать одной кнопкой **Desktop Pet** прямо из боковой панели Antigravity.

### 3. Проверка тестов

```bash
node --test tests/i18n-auto.test.mjs
```

### Конфигурация и данные

Все настройки, состояние хуков и координаты на рабочем столе хранятся локально:

- **Windows:** `%USERPROFILE%\.antigravity-femmesoule-pet\unified-config.json`
- **macOS / Linux:** `~/.antigravity-femmesoule-pet/unified-config.json`

## Архитектура

```text
femmesoule-antigravity-pet/
├── assets/
│   ├── logo.png                    # Логотип плагина
│   ├── characters/femmesoule/      # Спрайты, WebM-позы и реплики EN/RU для FemmeSoule
│   ├── sounds/                     # Звук завершения таймера
│   └── ...                         # Базовые ассеты и резервные медиафайлы
├── desktop/
│   ├── main.mjs                    # Главный процесс Electron, меню и IPC
│   ├── renderer.js                 # Рендерер оверлея, кольца квот/CTX и таймер
│   ├── index.html & styles.css     # Разметка и стили оверлея
│   ├── hit-test.mjs & layout.mjs   # Попиксельный hit-test и раскладка по мониторам
│   ├── toy-renderer.mjs            # Физика дразнилки с пером и клубка ниток
│   └── adapters/antigravity.mjs    # Адаптер состояний и реплик Antigravity
├── docs/images/                    # Видео и скриншоты для README
│   ├── femmesoule-showcase.webp    # Анимированное превью 40-сек обзора
│   ├── FemmeSoule-Pet-Showcase-v2.mp4 # Полное видео 1080p со звуком
│   ├── femmesoule-desktop.jpg      # Desktop Pet и кольца поверх обоев темы
│   └── femmesoule-sidebar.jpg      # Скриншот боковой панели Antigravity
├── femmesoule-theme/               # Встроенная тема UI для Antigravity (Dark & Light)
│   ├── plugin.json                 # Манифест плагина темы
│   ├── themes/                     # femmesoule-dark.json и femmesoule-light.json
│   └── assets/                     # Анимированные SVG-обои Home/Chat и логотип
├── sidecars/gemini_chan/
│   ├── main.mjs                    # Бэкенд Antigravity SidecarApp
│   ├── app.js & index.html         # Боковая панель, CTX, API-эквивалент и Настройки
│   ├── i18n.mjs                    # EN/RU переводы и автоопределение локали
│   ├── context.mjs & quota*.mjs    # Локальные трекеры контекста и квот
│   └── actions.json & quotes.json  # Каталог действий и реплик
├── scripts/
│   ├── install.mjs                 # Кроссплатформенный установщик (.ps1 / .sh)
│   ├── runtime-paths.mjs           # Атомарное хранилище unified-config с блокировкой
│   ├── hook-bridge.mjs             # Мост хуков жизненного цикла агента
│   ├── api-value.mjs               # Расчёт API-эквивалента и экономии кэша
│   └── character-registry.mjs      # Реестр персонажей и фоллбеков действий
├── tests/                          # Автоматические тесты на Node.js
├── hooks.json                      # Конфигурация хуков Antigravity
└── plugin.json                     # Манифест плагина Antigravity
```

## Лицензия и благодарности

Распространяется по лицензии [MIT License](LICENSE).

> Основано на оригинальном плагине **[gemini-chan-antigravity-pet](https://github.com/OrangeOrcaDraws/gemini-chan-antigravity-pet)** от **OrangeOrcaDraws** ([@OrangeOrcaDraws в X](https://x.com/OrangeOrcaDraws)). Оригинальные иллюстрации Gemini-chan в `assets/` распространяются на условиях некоммерческого использования с указанием авторства OrangeOrcaDraws — подробнее см. в [LICENSE](LICENSE).

---

*P.S. Да, я понимаю, что хвост отличается от оригинала, но мне кажется, с ним она выглядит намного милее.*

*P.P.S. В дальнейшем, когда доработаю плагин, планирую выпустить отдельное десктопное приложение с этой милой девочкой 😊*
