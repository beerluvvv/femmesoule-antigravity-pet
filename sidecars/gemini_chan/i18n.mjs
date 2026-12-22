export const languages = { en: 'English', ru: 'Русский' };

function localeToLanguage(locale) {
  if (typeof locale !== 'string') return null;
  for (const part of locale.split(':')) {
    const tag = part.trim().split(/[.@]/)[0];
    if (!tag || /^(?:c|posix)$/i.test(tag)) continue;
    return /^ru(?:$|[-_])/i.test(tag) ? 'ru' : 'en';
  }
  return null;
}

export function detectSystemLanguage(locales) {
  const candidates = [];
  if (Array.isArray(locales)) {
    candidates.push(...locales);
  } else if (typeof locales === 'string') {
    candidates.push(locales);
  } else {
    if (typeof navigator !== 'undefined') {
      if (Array.isArray(navigator.languages)) candidates.push(...navigator.languages);
      if (navigator.language) candidates.push(navigator.language);
    }
    if (typeof process !== 'undefined' && process.env) {
      candidates.push(process.env.LC_ALL, process.env.LC_MESSAGES, process.env.LANG, process.env.LANGUAGE);
    }
    try {
      const intlLocale = Intl.DateTimeFormat().resolvedOptions().locale;
      if (intlLocale) candidates.push(intlLocale);
    } catch {}
  }
  for (const candidate of candidates) {
    const detected = localeToLanguage(candidate);
    if (detected) return detected;
  }
  return 'en';
}

export function normalizeLanguagePreference(value) {
  return value === 'auto' || Object.hasOwn(languages, value) ? value : 'auto';
}

export function normalizeLanguage(value, locales) {
  if (Object.hasOwn(languages, value)) return value;
  if (typeof value === 'string' && value !== 'auto' && value.trim()) {
    return localeToLanguage(value) ?? 'en';
  }
  return detectSystemLanguage(locales);
}

const copy = {
  'API-equivalent value': 'Эквивалент по API',
  'This conversation': 'Этот чат',
  'Switch API period to {period}': 'Переключить период API на {period}',
  'Current cycle': 'Текущий цикл',
  'Cycle · {pool}': 'Цикл · {pool}',
  'Cache saved': 'Экономия кэша',
  'Saved {amount}': 'Сэкономлено {amount}',
  '{tokens} cache hit': 'Кэш-хит {tokens}',
  '{pool} cycle · {count} chats': '{pool} · {count} чатов за цикл',
  '{pool} cycle · 1 chat': '{pool} · 1 чат за цикл',
  'Conversation total · API list-price estimate': 'Итого по чату · оценка по прайсу API',
  'Uses recorded tokens. Fees such as cache storage are excluded.': 'По записанным токенам. Хранение кэша и доп. сборы не учитываются.',
  'Uncached input': 'Ввод без кэша',
  'Cache saved {amount} · {tokens} tokens hit': 'Кэш сэкономил {amount} · {tokens} токенов',
  'Cache hits {tokens} tokens': 'Кэш-хит {tokens} токенов',
  'Cache details unavailable': 'Нет данных по кэшу',
  'Cache hits': 'Попадания в кэш',
  'Cache writes': 'Запись в кэш',
  'Output tokens': 'Выходные токены',
  'Total tokens': 'Всего токенов',
  'Estimated cache read value': 'Оценка чтения из кэша',
  'With reads at full input price': 'Если считать чтения по полной цене ввода',
  'Last call cache hit {percent}% ({tokens})': 'Кэш последнего вызова: {percent}% ({tokens})',
  'Some model calls have no list price': 'Для части вызовов нет прайса',
  'Reset Desktop Positions': 'Сбросить позиции на рабочем столе',
  'Ignore Reduced Motion': 'Игнорировать уменьшение анимаций ОС',
  'Edge Inset': 'Отступ от края',
  'Show Dock Icon': 'Показать иконку в Dock',
  'Show Taskbar Icon': 'Показать иконку на панели задач',
  'Show Dock / Taskbar Icon': 'Показать иконку в Dock / панели задач',
  'Click to pet & toggle rings · Drag to move · Right-click for actions': 'Клик — погладить и кольца · Перетащить — схватить · ПКМ — меню',
  'Always Show': 'Всегда показывать',
  'Click to Show': 'По клику',
  'Hide FemmeSoule': 'Скрыть FemmeSoule',
  'Hide Claude-chan': 'Скрыть Claude-chan',
  'Hide Gemini-chan': 'Скрыть Gemini-chan',
  'Hide Quota Ring': 'Скрыть кольцо квоты',
  'Hide Context Ring': 'Скрыть кольцо контекста',
  'Hide Timer Ring': 'Скрыть кольцо таймера',
  'Show Timer Ring': 'Показать кольцо таймера',
  'Timer Ring': 'Кольцо таймера',
  'Timer': 'Таймер',
  'Start': 'Старт',
  'Pause': 'Пауза',
  'Resume': 'Продолжить',
  'Reset': 'Сброс',
  'Done!': 'Готово!',
  'Hours': 'Ч',
  'Minutes': 'Мин',
  'Seconds': 'Сек',
  'h': 'ч',
  'm': 'м',
  's': 'с',
  'Hide buttons': 'Скрыть кнопки',
  'Show buttons': 'Показать кнопки',
  'Close All Desktop Windows': 'Закрыть все окна питомца',
  'Hide': 'Скрыть',
  'Hide the desktop overlay temporarily': 'Временно скрыть оверлей',
  'Show the desktop overlay': 'Показать оверлей на рабочем столе',
  'Show the desktop pet': 'Показать питомца на рабочем столе',
  'Character': 'Персонаж',
  'Automatic': 'Автоматически',
  'Outfit': 'Образ',
  'Auto · Follow Routine': 'Авто · по времени суток',
  'Default': 'Стандартный',
  'Settings': 'Настройки',
  'Close': 'Закрыть',
  'Color Theme': 'Цветовая тема',
  'Auto · Follow Theme': 'Авто · как в теме',
  'Native': 'Системная',
  'Aurora': 'Аврора',
  'Sakura': 'Сакура',
  'Show all model quotas': 'Показать квоты всех моделей',
  'Sidebar': 'Боковая панель',
  'General': 'Общие',
  'Show Desktop Controls': 'Кнопки Desktop Pet',
  'Show Context Card': 'Карточка контекста',
  'Context Ring Readout': 'Формат кольца контекста',
  'Percentage': 'Проценты',
  'Tokens': 'Токены',
  'Gemini · 5h': 'Gemini · 5ч',
  'Gemini · Weekly': 'Gemini · Неделя',
  'Claude / GPT · 5h': 'Claude / GPT · 5ч',
  'Claude / GPT · Weekly': 'Claude / GPT · Неделя',
  'Details': 'Подробнее',
  'Default model': 'Модель по умолчанию',
  'Conversation Messages': 'Сообщения чата',
  'Agent Replies': 'Ответы агента',
  'Tool Calls': 'Вызовы инструментов',
  'System & Extensions': 'Система и расширения',
  '{category}: {tokens} tokens ({percent}%)': '{category}: {tokens} токенов ({percent}%)',
  'Cache hit {percent}% ({tokens})': 'Кэш-хит {percent}% ({tokens})',
  'Cache {percent}%': 'Кэш {percent}%',
  '{tokens} free': 'свободно {tokens}',
  'Compacted {count} · Saved {tokens}': 'Сжатий: {count} · сэкономлено {tokens}',
  '{skills} skills · {mcp} MCP': '{skills} скиллов · {mcp} MCP',
  'Could not change the desktop toy.': 'Не удалось переключить игрушку.',
  'Actions': 'Действия',
  'Companion': 'Компаньон',
  'Companion actions': 'Действия компаньона',
  'Desktop Pet': 'Desktop Pet',
  'Desktop Display': 'Окно на рабочем столе',
  'Auto-Start with Antigravity': 'Автозапуск с Antigravity',
  'Pet': 'Питомец',
  'Pet {name}': 'Погладить {name}',
  '{count} pets': 'поглаживаний: {count}',
  'Click to pet · Drag to move · Right-click for actions': 'Клик — погладить · Перетащить — схватить · ПКМ — меню',
  'Show Pet': 'Показать питомца',
  'Show Quota Ring': 'Показать кольцо квоты',
  'Show Context Ring': 'Показать кольцо контекста',
  'Context Ring': 'Кольцо контекста',
  'Quota Ring': 'Кольцо квоты',
  'Quota': 'Квота',
  'CTX': 'CTX',
  'Language': 'Язык',
  'Auto (System)': 'Авто (Система)',
  'Auto': 'Авто',
  'Manual': 'Вручную',
  'Auto · Follow Agent': 'Авто · следовать за агентом',
  'Auto · Follow Antigravity': 'Авто · следовать за Antigravity',
  'Resume Auto · Follow Agent': 'Вернуть Авто · за агентом',
  'Choose an action': 'Выбрать действие',
  '{count} active': 'активно: {count}',
  'Pinned: {action}': 'Закреплено: {action}',
  'Work States': 'Рабочие позы',
  'Reactions & Specials': 'Реакции и спецэффекты',
  'Chill & Vibes': 'Отдых и вайб',
  'Model Quotas': 'Квоты моделей',
  'Refresh Quota': 'Обновить квоту',
  'Checking quotas…': 'Проверяю квоты…',
  'Quota unavailable': 'Квота недоступна',
  'Weekly limit': 'Недельный лимит',
  '5h limit': 'Лимит на 5ч',
  'Weekly': 'Неделя',
  '5h': '5ч',
  'Gemini Models': 'Модели Gemini',
  'Claude and GPT models': 'Модели Claude и GPT',
  'Reset due': 'Ожидание сброса',
  'Resets in {time}': 'Сброс через {time}',
  'Weekly quota segments': 'Сегменты недельной квоты',
  'Off': 'Выкл',
  'Weekly days': 'По дням недели',
  'Custom segments': 'Своё число сегментов',
  'Mon': 'Пн',
  'Monday': 'Понедельник',
  'Tue': 'Вт',
  'Tuesday': 'Вторник',
  'Wed': 'Ср',
  'Wednesday': 'Среда',
  'Thu': 'Чт',
  'Thursday': 'Четверг',
  'Fri': 'Пт',
  'Friday': 'Пятница',
  'Sat': 'Сб',
  'Saturday': 'Суббота',
  'Sun': 'Вс',
  'Sunday': 'Воскресенье',
  'Segments': 'Сегменты',
  'Today’s floor: keep {percent} for 1 more day': 'Ориентир на сегодня: оставь {percent} на 1 день',
  'Today’s floor: keep {percent} for {days} more days': 'Ориентир на сегодня: оставь {percent} на {days} дн.',
  'Today +{percent}%': 'Запас сегодня +{percent}%',
  'Over −{percent}%': 'Перерасход −{percent}%',
  'Ring': 'Кольцо',
  '{percent} remaining': 'осталось {percent}',
  'Show model quotas': 'Показать квоты моделей',
  'Context': 'Контекст',
  'Context: {usage}': 'Контекст: {usage}',
  'Context: unavailable': 'Контекст: недоступно',
  'Usage unavailable': 'Нет данных',
  'Toggle context details': 'Показать/скрыть детали контекста',
  'Play with toy': 'Поиграть с игрушкой',
  'Lock Selected Action': 'Закрепить выбранное действие',
  'Always on Top': 'Поверх всех окон',
  'Quiet Bubbles': 'Реже показывать реплики',
  'Play Toy': 'Игрушки',
  'Feed Tokens': 'Покормить токенами',
  'Feather Wand': 'Дразнилка с пером',
  'Yarn Ball': 'Клубок ниток',
  'Put Away': 'Убрать игрушку',
  'Automatic Bubbles': 'Автоматические реплики',
  'Sound Effects': 'Звуковые эффекты',
  'Check for updates': 'Проверка обновлений',
  'Check now': 'Проверить',
  'Checking for updates…': 'Проверяю обновления…',
  'You’re up to date.': 'Установлена последняя версия.',
  'Update check failed.': 'Не удалось проверить обновления.',
  'New version {version}': 'Доступна версия {version}',
  'Copy command': 'Скопировать команду',
  'Copy update command': 'Скопировать команду обновления',
  'Update command': 'Команда обновления',
  'Release notes': 'Список изменений',
  'Ignore this version': 'Пропустить версию',
  'Copied': 'Скопировано',
  'Show Quota Card': 'Карточка квоты',
  'Layout Side': 'Сторона экрана',
  'Left': 'Слева',
  'Right': 'Справа',
  'Size': 'Размер',
  'Small (60%)': 'Маленький (60%)',
  'Compact (80%)': 'Компактный (80%)',
  'Normal (100%)': 'Обычный (100%)',
  'Large (120%)': 'Крупный (120%)',
  'Extra Large (140%)': 'Огромный (140%)',
  'Hide Desktop Window': 'Скрыть окно питомца',
  'Show Desktop Window': 'Показать окно питомца',
  'Quit': 'Выход',
  'Desktop install command': 'Команда установки Desktop Pet',
  'Copy desktop install command': 'Скопировать команду установки Desktop Pet',
  'Copied. Run in a terminal.': 'Скопировано. Запусти в терминале.',
  'Pop speech bubble': 'Убрать реплику',
  'Could not close the desktop pet. Try its tray menu.': 'Не удалось закрыть Desktop Pet. Попробуй через трей.',
  'Could not start the desktop pet. Try again.': 'Не удалось запустить Desktop Pet. Попробуй ещё раз.',
  'Could not reach the desktop pet controls. Try again.': 'Нет связи с Desktop Pet. Попробуй ещё раз.',
  'Could not change the desktop ring. Try again.': 'Не удалось переключить кольцо квоты. Попробуй ещё раз.',
  'Quota refresh could not reach Gemini-chan.': 'Не удалось обновить квоту.',
  'Gemini-chan could not save the change.': 'Не удалось сохранить настройку.',
  'Gemini-chan could not load its actions. Reopen the panel to try again.': 'Не удалось загрузить действия. Переоткрой панель.',
  'Reconnecting to Gemini-chan…': 'Переподключение…'
};

const actionCopy = {
  idle: 'Ожидание', thinking: 'Думает', coding: 'Кодит',
  reading: 'Читает', running: 'Выполняет', done: 'Готово',
  error: 'Паника (ошибка)', low_quota: 'Мало квоты',
  petting: 'Поглаживание', reset_hype: 'Квота обновилась',
  searching: 'Ищет', sweat: 'Кранчит', sleeping: 'Дремлет',
  coffee: 'Перерыв', proud: 'Довольная',
  music: 'Вайбит', waiting: 'Ждёт',
  magic: 'Магия', spin: 'Крутится', wave: 'Машет',
  wrench: 'Чинит', notes: 'Заметки',
  brainstorm: 'Идея!', dangling: 'Схватили!',
  eat_tokens: 'Перекус токенами', edge_peek: 'Выглядывает',
  holo_desk: 'За столом', holo_panels: 'Панели',
  pout_turn: 'Дуется',
  morning_stretch: 'Потягушки',
  noon_wrist_stretch: 'Разминка',
  evening_lamp: 'Ночник',
  bedtime_blanket: 'Под плед',
  planet_flick: 'Щелбан',
  pet_nuzzle: 'Ластится',
  head_tilt_wait: 'Наклон головы',
  quota_half: 'Половина квоты'
};

function entryFor(entries, language) {
  return normalizeLanguage(language) === 'ru' ? entries : undefined;
}

export function t(language, key, values = {}) {
  return (entryFor(copy[key], language) ?? key)
    .replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
}

export function actionLabel(language, action) {
  return entryFor(actionCopy[action?.id], language) ?? action?.label ?? 'Idle';
}

export function quotaName(language, name) {
  const normalized = name.replace('Claude & GPT', 'Claude / GPT');
  return Object.hasOwn(copy, normalized) ? t(language, normalized)
    : normalized.replace(/ · (Weekly|5h)$/, (_, period) => ' · ' + t(language, period));
}

export function contextTooltip(language, context) {
  return context?.details?.[0]
    ? t(language, 'Context: {usage}', { usage: context.details[0] })
    : t(language, 'Context: unavailable');
}
