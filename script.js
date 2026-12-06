const CALENDAR_YEAR = 2026;
const UK_TIMEZONE = "Europe/London";
const STORAGE_KEY = `advent_squares_1_20_${CALENDAR_YEAR}_uk_warn_v1`;
const MOON_IMAGE = "images/moon.jpg";
const VIRGO_HOROSCOPE = "Сегодня звёзды советуют не торопить события, попить чай и проверить, не появился ли в кармане миллион баксов.";
const WIDE_NUMS = new Set([2, 5, 8, 12, 15, 19]);
const DAYS = [
  { num: 1,  unlockDay: 6,  color: "sq-green", pat: "pat-dots",    sqImage: "", sqLabel: "", title: "Сегодня Миколайчик и к тебе пришел", text: "Ты себя хорошо вел в этом году, так что он тебе принес подарок. Но не радуйся, другие дни будут не такие щедрые. ", image: "", linkText: "", linkUrl: "" },
{ num: 2,  unlockDay: 7,  color: "sq-cream", pat: "pat-grid",    sqImage: "", sqLabel: "", title: "Если ответишь на все вопросы, получишь лям баксов)", text: "", image: "", linkText: "", linkUrl: "", isDay2Quiz: true },
  { num: 3,  unlockDay: 8,  color: "sq-green", pat: "pat-cross",   sqImage: "", sqLabel: "", title: "Окошко №3", text: "Я так делаю, но ты так не делай))", image: "", linkText: "", linkUrl: "" },
  { num: 4,  unlockDay: 9,  color: "sq-rust",  pat: "pat-stripes", sqImage: "", sqLabel: "", title: "Окошко №4", text: "Я так делаю, но ты так не делай))", image: "", linkText: "", linkUrl: "" },
  { num: 5,  unlockDay: 10, color: "sq-cream", pat: "pat-dots",    sqImage: "", sqLabel: "", title: "Окошко №5", text: "Я так делаю, но ты так не делай))", image: "", linkText: "", linkUrl: "" },
  { num: 6,  unlockDay: 11, color: "sq-plum",  pat: "pat-grid",    sqImage: "", sqLabel: "", title: "Окошко №6", text: "Я так делаю, но ты так не делай))", image: "", linkText: "", linkUrl: "" },
  { num: 7,  unlockDay: 12, color: "sq-green", pat: "pat-stripes", sqImage: "", sqLabel: "", title: "Окошко №7", text: "Я так делаю, но ты так не делай))", image: "", linkText: "", linkUrl: "" },
  { num: 8,  unlockDay: 13, color: "sq-cream", pat: "pat-cross",   sqImage: "", sqLabel: "", title: "Окошко №8", text: "Я так делаю, но ты так не делай))", image: "", linkText: "", linkUrl: "" },
  { num: 9,  unlockDay: 14, color: "sq-green", pat: "pat-grid",    sqImage: "", sqLabel: "", title: "Окошко №9", text: "Я так делаю, но ты так не делай))", image: "", linkText: "", linkUrl: "" },
  { num: 10, unlockDay: 15, color: "sq-rust",  pat: "pat-dots",    sqImage: "", sqLabel: "", title: "Окошко №10", text: "Я так делаю, но ты так не делай))", image: "", linkText: "", linkUrl: "" },
  { num: 11, unlockDay: 16, color: "sq-cream", pat: "pat-stripes", sqImage: "", sqLabel: "", title: "Окошко №11", text: "Я так делаю, но ты так не делай))", image: "", linkText: "", linkUrl: "" },
  { num: 12, unlockDay: 17, color: "sq-green", pat: "pat-cross",   sqImage: "", sqLabel: "", title: "Окошко №12", text: "Я так делаю, но ты так не делай))", image: "", linkText: "", linkUrl: "" },
  { num: 13, unlockDay: 18, color: "sq-plum",  pat: "pat-dots",    sqImage: "", sqLabel: "", title: "Окошко №13", text: "Я так делаю, но ты так не делай))", image: "", linkText: "", linkUrl: "" },
  { num: 14, unlockDay: 19, color: "sq-cream", pat: "pat-stripes", sqImage: "", sqLabel: "", title: "Окошко №14", text: "Я так делаю, но ты так не делай))", image: "", linkText: "", linkUrl: "" },
  { num: 15, unlockDay: 20, color: "sq-green", pat: "pat-grid",    sqImage: "", sqLabel: "", title: "Окошко №15", text: "Я так делаю, но ты так не делай))", image: "", linkText: "", linkUrl: "" },
  { num: 16, unlockDay: 21, color: "sq-rust",  pat: "pat-cross",   sqImage: "", sqLabel: "", title: "Окошко №16", text: "Я так делаю, но ты так не делай))", image: "", linkText: "", linkUrl: "" },
  { num: 17, unlockDay: 22, color: "sq-green", pat: "pat-stripes", sqImage: "", sqLabel: "", title: "Окошко №17", text: "Я так делаю, но ты так не делай))", image: "", linkText: "", linkUrl: "" },
  { num: 18, unlockDay: 23, color: "sq-plum",  pat: "pat-grid",    sqImage: "", sqLabel: "", title: "Окошко №18", text: "Я так делаю, но ты так не делай))", image: "", linkText: "", linkUrl: "" },
  { num: 19, unlockDay: 24, color: "sq-cream", pat: "pat-dots",    sqImage: "", sqLabel: "", title: "Окошко №19", text: "Я так делаю, но ты так не делай))", image: "", linkText: "", linkUrl: "" },
  { num: 20, unlockDay: 25, color: "sq-green", pat: "pat-cross",   sqImage: "", sqLabel: "", title: "Окошко №20", text: "Я так делаю, но ты так не делай))", image: "", linkText: "", linkUrl: "" }
];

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
function renderDay2Quiz() {
  const questions = [
    {
      q: "1. В какой кофте я была при нашей первой встрече в Польше?",
      options: [
        { text: "Кофта в сердечки", ok: true },
        { text: "Малиновая приора", ok: false },
        { text: "Я не знаю", ok: false }
      ]
    },
    {
      q: "2. Что мы пили в тот вечер?",
      options: [
        { text: "Гараж", ok: true },
        { text: "Писька", ok: false },
        { text: "кокакола", ok: false }
      ]
    },
    {
      q: "3. Сколько зебр я привезла с собой?",
      allWrongRetry: true,
      options: [
        { text: "сиксевен", ok: false },
        { text: "Две ручные зебры", ok: false },
        { text: "Полосатый табун", ok: false }
      ]
    }
  ];

  let lives = 3;
  let step = 0;

  function heartsHtml() {
    return Array.from({ length: 3 }, (_, i) =>
      i < lives
        ? `<span style="color:#c92a2a;font-size:1.15rem;">♥</span>`
        : `<span style="color:rgba(90,25,22,0.25);font-size:1.15rem;">♡</span>`
    ).join(" ");
  }

  function drawQuestion(customMsg = "") {
    modalTitle.textContent = "Сегодня у тебя будет очень щедрый подарок";
    modalText.textContent = "";

    const current = questions[step];
    const btnsHtml = current.options
      .map(
        (opt, idx) => `
          <button
            type="button"
            class="quiz-opt-btn deal-no-grow"
            data-idx="${idx}"
            style="
              display: block;
              width: 100%;
              margin: 8px 0;
              padding: 10px 14px;
              border-radius: 8px;
              border: 1.5px solid #7c2420;
              background: #fff6e8;
              color: #4f1b17;
              font-weight: 700;
              font-size: 0.92rem;
              cursor: pointer;
            "
          >${opt.text}</button>
        `
      )
      .join("");

    modalMedia.innerHTML = `
      <div style="max-width: 340px; margin: 0 auto; text-align: center;">
        <div style="
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 10px;
          padding: 6px 10px;
          border-radius: 8px;
          background: rgba(124, 36, 32, 0.08);
        ">
          <span style="font-size: 0.78rem; font-weight: 700; color: #7c2420;">1000000$</span>
          <span aria-label="Осталось сердечек">${heartsHtml()}</span>
        </div>
        <p style="font-size: 0.84rem; color: #6e352f; margin-bottom: 10px;">
          Но сначала тебе нужно ответить на три простых вопроса. За каждый неправильный вопрос будет сниматься 1 сердечко.
        </p>
        <p style="font-weight: 700; font-size: 0.98rem; margin-bottom: 10px; color: #5a1916;">
          ${current.q}
        </p>
        <div>${btnsHtml}</div>
        <p id="quizStatus" style="min-height: 22px; margin-top: 10px; font-size: 0.88rem; font-weight: 700; color: #8b1e1b;">${customMsg}</p>
      </div>
    `;

    modalMedia.querySelectorAll(".quiz-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-idx"));
        const chosen = current.options[idx];

        if (current.allWrongRetry) {
          lives = Math.max(0, lives - 1);
          if (lives <= 0) {
            showCompensationLetter();
          } else {
            drawQuestion("Упс, ошибся (-1 сердечко)");
          }
          return;
        }

        if (chosen.ok) {
          step += 1;
          drawQuestion();
        } else {
          lives -= 1;
          if (lives <= 0) {
            showCompensationLetter();
          } else {
            drawQuestion("Упс, ошибся (-1 сердечко)");
          }
        }
      });
    });
  }

  function showCompensationLetter() {
    modalTitle.textContent = "Моральная компенсация";
    modalMedia.innerHTML = `
      <div style="max-width: 340px; margin: 0 auto 10px; text-align: center;">
        <img
          src="${MOON_IMAGE}"
          alt="Луна — убывающий серп"
          style="
            display: block;
            width: 195px;
            height: 195px;
            object-fit: cover;
            border-radius: 50%;
            margin: 0 auto 12px;
            border: 3px solid #7c2420;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
            background: #000;
          "
        />
      </div>
    `;
    modalText.textContent =
      "К сожалению, ты не смог ответить даже на такие простые вопросы хотя тебе давалось аж три попытки.\n\n" +
      "Миллион я пожертвовала на корм зебрам, а тебе полагается моральная компенсация. Эта луна светила в ночь когда я к тебе приехала. К сожалению она убывающая, поэтому глубокого смысла не будет. \n\n" 
  }

  drawQuestion();
}
function openModal(item) {
  modalDate.textContent = `Окошко №${item.num} · ${item.unlockDay} декабря`;
  modalLink.hidden = true;
  modalLink.href = "#";

  if (item.isDay2Quiz) {
    renderDay2Quiz();
  } else {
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
    }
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
function renderVirgoHoroscope() {
  if (!progressEl || !progressEl.parentNode) return;

  let box = document.getElementById("virgoHoroscopeBox");
  if (!box) {
    box = document.createElement("div");
    box.id = "virgoHoroscopeBox";
    box.style.margin = "10px auto 4px";
    box.style.maxWidth = "680px";
    box.style.padding = "8px 14px";
    box.style.borderRadius = "10px";
    box.style.background = "rgba(250, 235, 212, 0.12)";
    box.style.border = "1px solid rgba(230, 194, 128, 0.35)";
    box.style.fontSize = "0.9rem";
    box.style.lineHeight = "1.4";
    box.style.textAlign = "center";
    progressEl.insertAdjacentElement("afterend", box);
  }

  box.innerHTML = `<strong style="color:#e6c280;">Гороскоп для Девы:</strong> ${VIRGO_HOROSCOPE}`;
}

function setupElusiveSecretButton() {
  if (document.getElementById("elusiveSecretBtn")) return;

  const taunts = [
    "Совершенно секретно",
    "Не поймаешь!",
    "Лох",
    "Бебебе",
    "Ну почти",
    "Попробуй еще раз",
    "Не сегодня)"
  ];

  const btn = document.createElement("button");
  btn.id = "elusiveSecretBtn";
  btn.type = "button";
  btn.textContent = "Секретное письмо";
  btn.style.position = "fixed";
  btn.style.right = "20px";
  btn.style.bottom = "20px";
  btn.style.zIndex = "9999";
  btn.style.padding = "10px 16px";
  btn.style.borderRadius = "999px";
  btn.style.border = "1.5px solid #e6c280";
  btn.style.background = "#3d0d0d";
  btn.style.color = "#fff3d6";
  btn.style.fontWeight = "700";
  btn.style.fontSize = "0.88rem";
  btn.style.cursor = "pointer";
  btn.style.boxShadow = "0 6px 18px rgba(0, 0, 0, 0.35)";
  btn.style.transition = "left 0.16s ease, top 0.16s ease";
  btn.style.userSelect = "none";

  let escapes = 0;

  function runAway(e) {
    if (e) e.preventDefault();
    escapes += 1;

    btn.textContent = taunts[escapes % taunts.length];

    const pad = 16;
    const rect = btn.getBoundingClientRect();
    const maxX = Math.max(pad, window.innerWidth - rect.width - pad);
    const maxY = Math.max(pad, window.innerHeight - rect.height - pad);

    let nextX = Math.floor(pad + Math.random() * (maxX - pad));
    let nextY = Math.floor(pad + Math.random() * (maxY - pad));

    if (Math.abs(nextX - rect.left) < 110) {
      nextX = rect.left > window.innerWidth / 2 ? pad + 20 : maxX - 20;
    }
    if (Math.abs(nextY - rect.top) < 90) {
      nextY = rect.top > window.innerHeight / 2 ? pad + 20 : maxY - 20;
    }

    btn.style.right = "auto";
    btn.style.bottom = "auto";
    btn.style.left = `${Math.max(pad, Math.min(maxX, nextX))}px`;
    btn.style.top = `${Math.max(pad, Math.min(maxY, nextY))}px`;
  }

  btn.addEventListener("mouseenter", runAway);
  btn.addEventListener("pointerdown", runAway);
  btn.addEventListener("touchstart", runAway, { passive: false });
  btn.addEventListener("click", runAway);

  document.body.appendChild(btn);
}

const _origRenderGrid = renderGrid;
renderGrid = function () {
  _origRenderGrid();
  renderVirgoHoroscope();
  setupElusiveSecretButton();
};
renderGrid();
setInterval(updateSingleTimer, 1000);