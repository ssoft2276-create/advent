const CALENDAR_YEAR = 2026;
const UK_TIMEZONE = "Europe/London";
const STORAGE_KEY = `advent_squares_1_20_${CALENDAR_YEAR}_uk_warn_v1`;

// Номера окошек, которые будут растянуты в ширину (на 2 колонки)
const WIDE_NUMS = new Set([2, 5, 8, 12, 15, 19]);

// Доступные цвета (color): "sq-green" | "sq-cream" | "sq-rust" | "sq-plum"
// Доступные узоры (pat): "" | "pat-dots" | "pat-stripes" | "pat-grid" | "pat-cross"
// sqImage — картинка на самом окошке (например "images/tree.webp")
// sqLabel — подпись под номером (если пусто "", будет дата вроде "6 дек")
// image   — картинка внутри открытого листка (например "images/day1.jpg")
const DAYS = [
  { num: 1,  unlockDay: 6,  color: "sq-green", pat: "pat-dots",    sqImage: "", sqLabel: "", title: "Сегодня Миколайчик и к тебе пришел", text: "Ты себя хорошо вел в этом году, так что он тебе принес подарок. Но не радуйся, другие дни будут не такие щедрые. ", image: "", linkText: "", linkUrl: "" },
  { num: 2,  unlockDay: 7,  color: "sq-cream", pat: "pat-grid",    sqImage: "", sqLabel: "", title: "Окошко №2", text: "Этот сюрприз ещё готовится — загляни сюда 7 декабря по времени UK.", image: "", linkText: "", linkUrl: "" },
  { num: 3,  unlockDay: 8,  color: "sq-green", pat: "pat-cross",   sqImage: "", sqLabel: "", title: "Окошко №3", text: "Этот сюрприз ещё готовится — загляни сюда 8 декабря по времени UK.", image: "", linkText: "", linkUrl: "" },
  { num: 4,  unlockDay: 9,  color: "sq-rust",  pat: "pat-stripes", sqImage: "", sqLabel: "", title: "Окошко №4", text: "Этот сюрприз ещё готовится — загляни сюда 9 декабря по времени UK.", image: "", linkText: "", linkUrl: "" },
  { num: 5,  unlockDay: 10, color: "sq-cream", pat: "pat-dots",    sqImage: "", sqLabel: "", title: "Окошко №5", text: "Этот сюрприз ещё готовится — загляни сюда 10 декабря по времени UK.", image: "", linkText: "", linkUrl: "" },
  { num: 6,  unlockDay: 11, color: "sq-plum",  pat: "pat-grid",    sqImage: "", sqLabel: "", title: "Окошко №6", text: "Этот сюрприз ещё готовится — загляни сюда 11 декабря по времени UK.", image: "", linkText: "", linkUrl: "" },
  { num: 7,  unlockDay: 12, color: "sq-green", pat: "pat-stripes", sqImage: "", sqLabel: "", title: "Окошко №7", text: "Этот сюрприз ещё готовится — загляни сюда 12 декабря по времени UK.", image: "", linkText: "", linkUrl: "" },
  { num: 8,  unlockDay: 13, color: "sq-cream", pat: "pat-cross",   sqImage: "", sqLabel: "", title: "Окошко №8", text: "Этот сюрприз ещё готовится — загляни сюда 13 декабря по времени UK.", image: "", linkText: "", linkUrl: "" },
  { num: 9,  unlockDay: 14, color: "sq-green", pat: "pat-grid",    sqImage: "", sqLabel: "", title: "Окошко №9", text: "Этот сюрприз ещё готовится — загляни сюда 14 декабря по времени UK.", image: "", linkText: "", linkUrl: "" },
  { num: 10, unlockDay: 15, color: "sq-rust",  pat: "pat-dots",    sqImage: "", sqLabel: "", title: "Окошко №10", text: "Этот сюрприз ещё готовится — загляни сюда 15 декабря по времени UK.", image: "", linkText: "", linkUrl: "" },
  { num: 11, unlockDay: 16, color: "sq-cream", pat: "pat-stripes", sqImage: "", sqLabel: "", title: "Окошко №11", text: "Этот сюрприз ещё готовится — загляни сюда 16 декабря по времени UK.", image: "", linkText: "", linkUrl: "" },
  { num: 12, unlockDay: 17, color: "sq-green", pat: "pat-cross",   sqImage: "", sqLabel: "", title: "Окошко №12", text: "Этот сюрприз ещё готовится — загляни сюда 17 декабря по времени UK.", image: "", linkText: "", linkUrl: "" },
  { num: 13, unlockDay: 18, color: "sq-plum",  pat: "pat-dots",    sqImage: "", sqLabel: "", title: "Окошко №13", text: "Этот сюрприз ещё готовится — загляни сюда 18 декабря по времени UK.", image: "", linkText: "", linkUrl: "" },
  { num: 14, unlockDay: 19, color: "sq-cream", pat: "pat-stripes", sqImage: "", sqLabel: "", title: "Окошко №14", text: "Этот сюрприз ещё готовится — загляни сюда 19 декабря по времени UK.", image: "", linkText: "", linkUrl: "" },
  { num: 15, unlockDay: 20, color: "sq-green", pat: "pat-grid",    sqImage: "", sqLabel: "", title: "Окошко №15", text: "Этот сюрприз ещё готовится — загляни сюда 20 декабря по времени UK.", image: "", linkText: "", linkUrl: "" },
  { num: 16, unlockDay: 21, color: "sq-rust",  pat: "pat-cross",   sqImage: "", sqLabel: "", title: "Окошко №16", text: "Этот сюрприз ещё готовится — загляни сюда 21 декабря по времени UK.", image: "", linkText: "", linkUrl: "" },
  { num: 17, unlockDay: 22, color: "sq-green", pat: "pat-stripes", sqImage: "", sqLabel: "", title: "Окошко №17", text: "Этот сюрприз ещё готовится — загляни сюда 22 декабря по времени UK.", image: "", linkText: "", linkUrl: "" },
  { num: 18, unlockDay: 23, color: "sq-plum",  pat: "pat-grid",    sqImage: "", sqLabel: "", title: "Окошко №18", text: "Этот сюрприз ещё готовится — загляни сюда 23 декабря по времени UK.", image: "", linkText: "", linkUrl: "" },
  { num: 19, unlockDay: 24, color: "sq-cream", pat: "pat-dots",    sqImage: "", sqLabel: "", title: "Сочельник", text: "Этот сюрприз ещё готовится — загляни сюда 24 декабря по времени UK.", image: "", linkText: "", linkUrl: "" },
  { num: 20, unlockDay: 25, color: "sq-green", pat: "pat-cross",   sqImage: "", sqLabel: "", title: "С Рождеством!", text: "Этот сюрприз ещё готовится — загляни сюда 25 декабря по времени UK.", image: "", linkText: "", linkUrl: "" }
];

// Фиксированный порядок вразнобой, чтобы карточки не прыгали при каждом клике
const SHUFFLED_ORDER = (() => {
  const list = [...DAYS];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
})();

const gridEl = document.getElementById("calendarGrid");
const progressEl = document.getElementById("progressText");

const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");
const modalDate = document.getElementById("modalDate");
const modalTitle = document.getElementById("modalTitle");
const modalMedia = document.getElementById("modalMedia");
const modalText = document.getElementById("modalText");
const modalLink = document.getElementById("modalLink");

const warnBackdrop = document.getElementById("warnBackdrop");
const warnClose = document.getElementById("warnClose");
const warnOk = document.getElementById("warnOk");
const warnTitle = document.getElementById("warnTitle");
const warnText = document.getElementById("warnText");

function getOpenedNums() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveOpenedNum(num) {
  const opened = new Set(getOpenedNums());
  opened.add(num);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...opened]));
  } catch {}
}

function getUkNowParts() {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: UK_TIMEZONE,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });

  const parts = formatter.formatToParts(new Date());
  const map = {};
  for (const p of parts) {
    if (p.type !== "literal") map[p.type] = Number(p.value);
  }
  return {
    year: map.year,
    month: map.month,
    day: map.day,
    hour: map.hour,
    minute: map.minute,
    second: map.second
  };
}

function getUkOffsetMinutes() {
  const now = new Date();
  const ukStr = now.toLocaleString("en-US", { timeZone: UK_TIMEZONE });
  const utcStr = now.toLocaleString("en-US", { timeZone: "UTC" });
  return Math.round((new Date(ukStr) - new Date(utcStr)) / 60000);
}

function getUkMidnightMs(dayNum) {
  const offsetMin = getUkOffsetMinutes();
  const utcMidnightMs = Date.UTC(CALENDAR_YEAR, 11, dayNum, 0, 0, 0);
  return utcMidnightMs - offsetMin * 60000;
}

function isItemUnlocked(item) {
  const uk = getUkNowParts();
  if (uk.year > CALENDAR_YEAR) return true;
  if (uk.year < CALENDAR_YEAR) return false;
  if (uk.month > 12) return true;
  if (uk.month < 12) return false;
  return uk.day >= item.unlockDay;
}

function isItemToday(item) {
  const uk = getUkNowParts();
  return uk.year === CALENDAR_YEAR && uk.month === 12 && uk.day === item.unlockDay;
}

function formatCountdown(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function getCountdownTargetNum(openedSet) {
  if (!openedSet.size) return null;
  const nextLocked = DAYS.find((item) => !isItemUnlocked(item));
  return nextLocked ? nextLocked.num : null;
}

// Здесь меняешь текст, когда он кликает на закрытое окошко раньше срока
function openWarning(item) {
  warnTitle.textContent = `Нельзя нахуй`;
  warnText.textContent = `Любимый, твоё окошко откроется ${item.unlockDay} декабря по твоему времени. Так что съебись отсюда`;

  warnBackdrop.classList.add("is-open");
  warnBackdrop.setAttribute("aria-hidden", "false");
}

function closeWarning() {
  warnBackdrop.classList.remove("is-open");
  warnBackdrop.setAttribute("aria-hidden", "true");
}

function updateProgress() {
  const count = getOpenedNums().length;
  progressEl.textContent = `Открыто: ${count} из ${DAYS.length}`;
}

function openModal(item) {
  modalDate.textContent = `Окошко №${item.num} · ${item.unlockDay} декабря`;
  modalTitle.textContent = item.title;
  modalText.textContent = item.text;

  if (item.image) {
    modalMedia.innerHTML = `<img src="${item.image}" alt="${item.title}" />`;
  } else {
    modalMedia.innerHTML = "";
  }

  if (item.linkText && item.linkUrl) {
    modalLink.textContent = item.linkText;
    modalLink.href = item.linkUrl;
    modalLink.hidden = false;
  } else {
    modalLink.hidden = true;
    modalLink.href = "#";
  }

  modalBackdrop.classList.add("is-open");
  modalBackdrop.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modalBackdrop.classList.remove("is-open");
  modalBackdrop.setAttribute("aria-hidden", "true");
}

function updateSingleTimer() {
  const timerEl = document.getElementById("activeCountdown");
  if (!timerEl) return;
  const targetDay = Number(timerEl.dataset.unlockDay);
  const diff = getUkMidnightMs(targetDay) - Date.now();
  if (diff <= 0) {
    renderGrid();
    return;
  }
  timerEl.textContent = formatCountdown(diff);
}

function renderGrid() {
  const openedSet = new Set(getOpenedNums());
  const countdownTargetNum = getCountdownTargetNum(openedSet);
  gridEl.innerHTML = "";

  SHUFFLED_ORDER.forEach((item) => {
    const unlocked = isItemUnlocked(item);
    const isToday = isItemToday(item);
    const isOpened = openedSet.has(item.num);
    const isWide = WIDE_NUMS.has(item.num);
    const showTimer = !unlocked && item.num === countdownTargetNum;
    const caption = item.sqLabel ? item.sqLabel : `${item.unlockDay} дек`;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `square ${isWide ? "is-wide" : ""} ${item.color} ${item.pat}`;

    if (!unlocked) btn.classList.add("is-locked");
    if (isToday) btn.classList.add("is-today");
    if (isOpened) btn.classList.add("is-opened");

    const diffMs = showTimer ? Math.max(0, getUkMidnightMs(item.unlockDay) - Date.now()) : 0;

    btn.innerHTML = `
      <span class="sq-num">${item.num}</span>
      ${item.sqImage ? `<img class="sq-art" src="${item.sqImage}" alt="" />` : ""}
      <span class="sq-label">${caption}</span>
      ${showTimer ? `<span class="sq-timer" id="activeCountdown" data-unlock-day="${item.unlockDay}">${formatCountdown(diffMs)}</span>` : ""}
    `;

    btn.addEventListener("click", () => {
      if (!unlocked) {
        openWarning(item);
        return;
      }
      saveOpenedNum(item.num);
      updateProgress();
      renderGrid();
      openModal(item);
    });

    gridEl.appendChild(btn);
  });

  updateProgress();
}

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) closeModal();
});

warnClose.addEventListener("click", closeWarning);
warnOk.addEventListener("click", closeWarning);
warnBackdrop.addEventListener("click", (event) => {
  if (event.target === warnBackdrop) closeWarning();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
    closeWarning();
  }
});

renderGrid();
setInterval(updateSingleTimer, 1000);