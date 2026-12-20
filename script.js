const CALENDAR_YEAR = 2026;
const UK_TIMEZONE = "Europe/London";
const STORAGE_KEY = `advent_squares_1_20_${CALENDAR_YEAR}_uk_warn_v1`;
const MOON_IMAGE = "images/moon.jpg";
const VIRGO_HOROSCOPE = "Завтра марс разрешает использовать свои умственные способности на 4%";
const WIDE_NUMS = new Set([2, 5, 8, 12, 15, 19]);

const ENVELOPE_SEALED = "images/Sealed.png";
const ENVELOPE_OPENING = "images/Opening.png";
const ENVELOPE_OPEN = "images/Open.png";
const SECRET_SCRATCH_NOTE = "Сегодня главный твой приз это я <3";
const CONFESSION_LETTER =
  "Мне не описать словами как я рада что ты у меня есть.\n" +
  "Я обожаю проводить с тобой время.\n" +
  "Мне нравится играть с тобой, смотреть сериалы, готовить кушать, заебывать тебя.\n" +
  "Только с тобой я могу быть с собой.\n" +
  "Ты самое лучшее что случалось со мной в жизни.\n" +
  "Люблю тебя";

const DAY4_HANGMAN_WORD = "ЛЮБИМЫЙ";
const DAY4_HANGMAN_HINT = "";
const DAY4_PRIZE_TITLE = "Твой приз за угаданное слово";
const DAY4_PRIZE_IMAGE = "images/day4-prize.jpg";
const DAY4_PRIZE_TEXT =
  "Шлюха\n\n" +
  "Твой приз это я";

const DAY5_TG_USERNAME = "mar1donna";
const DAY6_DONE_TITLE = "Окошко №6";
const DAY6_DONE_TEXT = "умничка";
const DAY7_NOTHING_REPLY = "Я же говорила, сегодня ничего. Давай, гуляй)";

const DAY8_WALK_PAIRS = [
  { id: "p1", img: "images/walk1.jpg", place: "Наша квартира" },
  { id: "p2", img: "images/walk2.jpg", place: "Японский сад" },
  { id: "p3", img: "images/walk3.jpg", place: "Зоопарк" },
  { id: "p4", img: "images/walk4.jpg", place: "Дорога к лидлу" }
];

const DAY9_MIRROR_IMAGE = "images/mirror.jpg";

const DAY10_PREDICTIONS = [
  "Сегодня тебе на голову упадет какаду",
  "Сегодня нельзя срать с 07:39 до 08:67",
  "Сегодня у тебя родится сын"
];

const DAY11_RESET_LABEL = "Сброс нашей любви";
const DAY11_RESET_ERROR_TITLE = "System invalid";
const DAY11_RESET_ERROR_TEXT = "я слишком тебя люблю";

const DAY13_SIGN_PROMPT = "Распишись здесь";
const DAY13_CONTRACT_TEXT =
  "Настоящим подтверждаю, что обмену, возврату и передаче другим пользователям не подлежу. " +
  "Обязуюсь служить своей любимой до конца жизни и не делать бубубу.";

const DAY15_BALL_ANSWERS = [
  "Да, но только если я согласна",
  "Спроси у меня, я лучше знаю",
  "Без шансов, даже не пытайся",
  "Сначала попей чай и подумай",
  "Звёзды говорят: иди нахуй",
  "Отказано",
  "Скорее да, чем нет",
  "Ошибка 404"
];

const DAY16_TARGET_SCORE = 12;
const DAY17_FACTS = [
  { text: "Я люблю тебя", isTrue: true, note: "Ну конечно люблю" },
  { text: "Я добровольно отказалась от сладкого на год", isTrue: false, note: "Я бы вскрылась нахуй" },
  { text: "Я злопамятная", isTrue: true, note: "Ну конечно))" },
  { text: "Я никогда не делаю скриншоты наших переписок", isTrue: false, note: "Ложь, коллекция растёт)" }
];
const DAY18_PUZZLE_IMAGE = "images/day18-puzzle.jpg";

const DAY19_BORED_TASKS = [
  "Скинь мне фотку того, что прямо сейчас перед тобой",
  "Напиши 3 причины по которым я умничка",
  "Запиши кружок",
  "Придумай обызвательство мне",
  "Попей водички"
];
const DAY20_SNAKE_TARGET = 8;
const DAY20_SNAKE_SECRET = "Умничка. Дарю тебе желание";

const DAYS = [
  { num: 1,  unlockDay: 6,  color: "sq-green", pat: "pat-dots",    sqImage: "", sqLabel: "", title: "Сегодня Миколайчик и к тебе пришел", text: "Ты себя хорошо вел в этом году, так что он тебе принес подарок. Но не радуйся, другие дни будут не такие щедрые. ", image: "", linkText: "", linkUrl: "" },
  { num: 2,  unlockDay: 7,  color: "sq-cream", pat: "pat-grid",    sqImage: "", sqLabel: "", title: "Если ответишь на все вопросы, получишь лям баксов)", text: "", image: "", linkText: "", linkUrl: "", isDay2Quiz: true },
  { num: 3,  unlockDay: 8,  color: "sq-green", pat: "pat-cross",   sqImage: "", sqLabel: "", title: "Окошко №3", text: "", image: "", linkText: "", linkUrl: "", isDay3Challenge: true },
  { num: 4,  unlockDay: 9,  color: "sq-rust",  pat: "pat-stripes", sqImage: "", sqLabel: "", title: "Окошко №4", text: "", image: "", linkText: "", linkUrl: "", isDay4Hangman: true },
  { num: 5,  unlockDay: 10, color: "sq-cream", pat: "pat-dots",    sqImage: "", sqLabel: "", title: "Пожелание на будущее", text: "", image: "", linkText: "", linkUrl: "", isDay5Capsule: true },
  { num: 6,  unlockDay: 11, color: "sq-plum",  pat: "pat-grid",    sqImage: "", sqLabel: "", title: "Кроссворд", text: "", image: "", linkText: "", linkUrl: "", isDay6Crossword: true },
  { num: 7,  unlockDay: 12, color: "sq-green", pat: "pat-stripes", sqImage: "", sqLabel: "", title: "Окошко №7", text: "", image: "", linkText: "", linkUrl: "", isDay7Nothing: true },
  { num: 8,  unlockDay: 13, color: "sq-cream", pat: "pat-cross",   sqImage: "", sqLabel: "", title: "Окошко №8", text: "", image: "", linkText: "", linkUrl: "", isDay8Match: true },
  { num: 9,  unlockDay: 14, color: "sq-green", pat: "pat-grid",    sqImage: "", sqLabel: "", title: "Взломай сейф", text: "", image: "", linkText: "", linkUrl: "", isDay9Safe: true },
  { num: 10, unlockDay: 15, color: "sq-rust",  pat: "pat-dots",    sqImage: "", sqLabel: "", title: "Выбери своё предсказание на сегодня", text: "", image: "", linkText: "", linkUrl: "", isDay10Predictions: true },
  { num: 11, unlockDay: 16, color: "sq-cream", pat: "pat-stripes", sqImage: "", sqLabel: "", title: "Сброс нашей любви", text: "", image: "", linkText: "", linkUrl: "", isDay11LoveReset: true },
  { num: 12, unlockDay: 17, color: "sq-green", pat: "pat-cross",   sqImage: "", sqLabel: "", title: "Насколько ты сегодня умничка", text: "", image: "", linkText: "", linkUrl: "", isDay12SmartMeter: true },
  { num: 13, unlockDay: 18, color: "sq-plum",  pat: "pat-dots",    sqImage: "", sqLabel: "", title: "Контракт", text: "", image: "", linkText: "", linkUrl: "", isDay13Contract: true },
  { num: 14, unlockDay: 19, color: "sq-cream", pat: "pat-stripes", sqImage: "", sqLabel: "", title: "Капча", text: "", image: "", linkText: "", linkUrl: "", isDay14Captcha: true },
  { num: 15, unlockDay: 20, color: "sq-green", pat: "pat-grid",    sqImage: "", sqLabel: "", title: "Магический шар", text: "", image: "", linkText: "", linkUrl: "", isDay15MagicBall: true },
  { num: 16, unlockDay: 21, color: "sq-rust",  pat: "pat-cross",   sqImage: "", sqLabel: "", title: "Лови сердечки", text: "", image: "", linkText: "", linkUrl: "", isDay16CatchHearts: true },
  { num: 17, unlockDay: 22, color: "sq-green", pat: "pat-stripes", sqImage: "", sqLabel: "", title: "Правда или ложь", text: "", image: "", linkText: "", linkUrl: "", isDay17TruthOrLie: true },
  { num: 18, unlockDay: 23, color: "sq-plum",  pat: "pat-grid",    sqImage: "", sqLabel: "", title: "Пазл из фотки", text: "", image: "", linkText: "", linkUrl: "", isDay18Puzzle: true },
  { num: 19, unlockDay: 24, color: "sq-cream", pat: "pat-dots",    sqImage: "", sqLabel: "", title: "Нажми, если скучно", text: "", image: "", linkText: "", linkUrl: "", isDay19BoredButton: true },
  { num: 20, unlockDay: 25, color: "sq-green", pat: "pat-cross",   sqImage: "", sqLabel: "", title: "Змейка с сюрпризом", text: "", image: "", linkText: "", linkUrl: "", isDay20Snake: true }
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
const envelopeBgImg = document.querySelector("#modalBackdrop .open-envelope-bg-img");
const envelopeContentEl = document.querySelector("#modalBackdrop .open-envelope-content");

const warnBackdrop = document.getElementById("warnBackdrop");
const warnClose = document.getElementById("warnClose");
const warnOk = document.getElementById("warnOk");
const warnTitle = document.getElementById("warnTitle");
const warnText = document.getElementById("warnText");

let animTimers = [];
let day11IntervalId = null;

function clearDay11Timer() {
  if (day11IntervalId) {
    clearInterval(day11IntervalId);
    day11IntervalId = null;
  }
}

function clearAnimTimers() {
  animTimers.forEach((id) => clearTimeout(id));
  animTimers = [];
  clearDay11Timer();
}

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
  warnTitle.textContent = "Нельзя нахуй";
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

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function openWalkPhotoLightbox(walkItem) {
  const existing = document.getElementById("day8PhotoLightbox");
  if (existing) existing.remove();

  const box = document.createElement("div");
  box.id = "day8PhotoLightbox";
  box.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 2500;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    background: rgba(12, 4, 4, 0.86);
    backdrop-filter: blur(4px);
  `;

  box.innerHTML = `
    <div style="
      position: relative;
      max-width: 92vw;
      max-height: 88vh;
      padding: 12px;
      border-radius: 14px;
      background: #fffaf0;
      border: 2px solid #b8423b;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
      text-align: center;
      color: #3d1814;
    ">
      <button
        id="day8PhotoLightboxClose"
        type="button"
        aria-label="Закрыть фото"
        style="
          position: absolute;
          top: 8px;
          right: 8px;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1.5px solid #b8423b;
          background: #fffaf0;
          color: #9e2d27;
          font-size: 1.05rem;
          font-weight: 800;
          cursor: pointer;
        "
      >✕</button>

      <img
        src="${walkItem.img}"
        alt="${walkItem.place}"
        style="
          display: block;
          max-width: min(82vw, 680px);
          max-height: 72vh;
          width: auto;
          height: auto;
          object-fit: contain;
          border-radius: 10px;
          margin: 0 auto;
        "
      />
    </div>
  `;

  document.body.appendChild(box);
  const closeBox = () => box.remove();
  box.addEventListener("click", (e) => {
    if (e.target === box) closeBox();
  });
  document.getElementById("day8PhotoLightboxClose").addEventListener("click", closeBox);
}

function renderDay8Match() {
  modalTitle.textContent = "Соедини картинку и место";
  modalText.textContent = "";

  const leftPhotos = shuffleArray(DAY8_WALK_PAIRS);
  const rightPlaces = shuffleArray(DAY8_WALK_PAIRS);

  let selectedLeftId = null;
  let selectedRightId = null;
  const matchedIds = new Set();

  const expandIconSvg = `
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="10 3 13 3 13 6"></polyline>
      <polyline points="6 13 3 13 3 10"></polyline>
      <line x1="13" y1="3" x2="9.5" y2="6.5"></line>
      <line x1="3" y1="13" x2="6.5" y2="9.5"></line>
    </svg>
  `;

  function drawBoard(statusMsg = "Выбери фотку и подходящее место") {
    const badgeColors = ["#b8423b", "#4d7c5b", "#8a5a2b", "#6b3f6e"];

    const leftHtml = leftPhotos
      .map((item) => {
        const isMatched = matchedIds.has(item.id);
        const isSelected = selectedLeftId === item.id;
        const pairIndex = DAY8_WALK_PAIRS.findIndex((p) => p.id === item.id);
        const badgeColor = badgeColors[pairIndex % badgeColors.length];

        return `
          <div
            class="day8-left-card deal-no-grow"
            data-id="${item.id}"
            style="
              position: relative;
              width: 100%;
              min-width: 0;
              margin-bottom: 8px;
              border-radius: 7px;
              ${isSelected && !isMatched ? "outline: 2.5px solid #d93829; outline-offset: 2px;" : ""}
              ${isMatched ? `outline: 2.5px solid ${badgeColor}; outline-offset: 2px;` : ""}
              cursor: ${isMatched ? "default" : "pointer"};
              opacity: ${isMatched ? "0.92" : "1"};
              box-sizing: border-box;
            "
          >
            <img
              src="${item.img}"
              alt="${item.place}"
              style="
                display: block;
                width: 100%;
                height: 105px;
                object-fit: cover;
                border-radius: 7px;
                background: rgba(184, 66, 59, 0.14);
              "
            />
            <button
              type="button"
              class="day8-zoom-btn deal-no-grow"
              data-zoom-id="${item.id}"
              title="Увеличить фото"
              aria-label="Увеличить фото"
              style="
                position: absolute;
                right: 5px;
                bottom: 5px;
                width: 24px;
                height: 24px;
                padding: 0;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                border-radius: 5px;
                border: 1px solid rgba(61, 24, 20, 0.35);
                background: rgba(255, 250, 240, 0.92);
                color: #2b6cb0;
                cursor: pointer;
              "
            >${expandIconSvg}</button>
            ${
              isMatched
                ? `<div style="margin-top: 2px; font-size: 0.65rem; font-weight: 800; color: ${badgeColor}; text-align: center;">✓ пара #${pairIndex + 1}</div>`
                : ""
            }
          </div>
        `;
      })
      .join("");

    const rightHtml = rightPlaces
      .map((item) => {
        const isMatched = matchedIds.has(item.id);
        const isSelected = selectedRightId === item.id;
        const pairIndex = DAY8_WALK_PAIRS.findIndex((p) => p.id === item.id);
        const badgeColor = badgeColors[pairIndex % badgeColors.length];

        return `
          <button
            type="button"
            class="day8-right-btn deal-no-grow"
            data-id="${item.id}"
            ${isMatched ? "disabled" : ""}
            style="
              display: flex;
              flex-direction: column;
              justify-content: center;
              width: 100%;
              min-width: 0;
              min-height: 105px;
              margin-bottom: 8px;
              padding: 8px 10px;
              border-radius: 7px;
              border: 1.5px solid ${isMatched ? badgeColor : isSelected ? "#d93829" : "#b8423b"};
              background: ${isMatched ? "rgba(77, 124, 91, 0.14)" : isSelected ? "#ffe8cc" : "#fffaf0"};
              color: #3d1814;
              text-align: left;
              cursor: ${isMatched ? "default" : "pointer"};
              opacity: ${isMatched ? "0.92" : "1"};
              box-sizing: border-box;
            "
          >
            <div style="font-size: 0.82rem; font-weight: 700; line-height: 1.25;">
              ${item.place}
            </div>
            ${
              isMatched
                ? `<div style="margin-top: 4px; font-size: 0.65rem; font-weight: 800; color: ${badgeColor};">✓ пара #${pairIndex + 1}</div>`
                : ""
            }
          </button>
        `;
      })
      .join("");

    modalMedia.innerHTML = `
      <div style="width: 100%; max-width: 440px; margin: 4px auto 0; text-align: center; box-sizing: border-box;">
        <div style="
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 8px;
          width: 100%;
          align-items: start;
        ">
          <div style="min-width: 0;">${leftHtml}</div>
          <div style="min-width: 0;">${rightHtml}</div>
        </div>
        <p id="day8MatchStatus" style="
          min-height: 20px;
          margin-top: 6px;
          font-size: 0.8rem;
          font-weight: 700;
          color: #9e2d27;
          line-height: 1.3;
        ">${statusMsg}</p>
      </div>
    `;

    function tryPair() {
      if (!selectedLeftId || !selectedRightId) return;

      if (selectedLeftId === selectedRightId) {
        matchedIds.add(selectedLeftId);
        selectedLeftId = null;
        selectedRightId = null;

        if (matchedIds.size === DAY8_WALK_PAIRS.length) {
          drawBoard("Умничка");
        } else {
          drawBoard(`Соединено: ${matchedIds.size} из ${DAY8_WALK_PAIRS.length}`);
        }
      } else {
        selectedLeftId = null;
        selectedRightId = null;
        drawBoard("Не туда");
      }
    }

    modalMedia.querySelectorAll(".day8-zoom-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const zoomId = btn.getAttribute("data-zoom-id");
        const found = DAY8_WALK_PAIRS.find((p) => p.id === zoomId);
        if (found) openWalkPhotoLightbox(found);
      });
    });

    modalMedia.querySelectorAll(".day8-left-card").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.getAttribute("data-id");
        if (!id || matchedIds.has(id)) return;
        selectedLeftId = selectedLeftId === id ? null : id;
        drawBoard(selectedLeftId ? "Теперь выбери место справа" : "Выбери фотку и подходящее место");
        tryPair();
      });
    });

    modalMedia.querySelectorAll(".day8-right-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        if (!id || matchedIds.has(id)) return;
        selectedRightId = selectedRightId === id ? null : id;
        drawBoard(selectedRightId ? "Теперь выбери фотку слева" : "Выбери фотку и подходящее место");
        tryPair();
      });
    });
  }

  drawBoard();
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
        ? `<span style="color:#c92a2a;font-size:1.05rem;">♥</span>`
        : `<span style="color:rgba(90,25,22,0.28);font-size:1.05rem;">♡</span>`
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
              margin: 5px 0;
              padding: 7px 12px;
              border-radius: 7px;
              border: 1.5px solid #b8423b;
              background: #fffaf0;
              color: #3d1814;
              font-weight: 700;
              font-size: 0.86rem;
              cursor: pointer;
            "
          >${opt.text}</button>
        `
      )
      .join("");

    modalMedia.innerHTML = `
      <div style="max-width: 360px; margin: 0 auto; text-align: center;">
        <div style="
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 6px;
          padding: 4px 10px;
          border-radius: 7px;
          background: rgba(184, 66, 59, 0.1);
        ">
          <span style="font-size: 0.76rem; font-weight: 700; color: #9e2d27;">1000000$</span>
          <span aria-label="Осталось сердечек">${heartsHtml()}</span>
        </div>
        <p style="font-size: 0.78rem; color: #5b2822; margin-bottom: 6px; line-height: 1.3;">
          Сначала ответь на три простых вопроса. За ошибку снимается 1 сердечко.
        </p>
        <p style="font-weight: 700; font-size: 0.9rem; margin-bottom: 6px; color: #3d1814; line-height: 1.3;">
          ${current.q}
        </p>
        <div>${btnsHtml}</div>
        <p id="quizStatus" style="min-height: 18px; margin-top: 6px; font-size: 0.82rem; font-weight: 700; color: #9e2d27;">${customMsg}</p>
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
      <div style="max-width: 340px; margin: 0 auto 6px; text-align: center;">
        <img
          src="${MOON_IMAGE}"
          alt="Луна — убывающий серп"
          style="
            display: block;
            width: 120px;
            height: 120px;
            object-fit: cover;
            border-radius: 50%;
            margin: 0 auto 8px;
            border: 2.5px solid #b8423b;
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.28);
            background: #000;
          "
        />
      </div>
    `;
    modalText.textContent =
      "К сожалению, ты не смог ответить даже на такие простые вопросы хотя тебе давалось аж три попытки.\n\n" +
      "Миллион я пожертвовала на корм зебрам, а тебе полагается моральная компенсация. Эта луна светила в ночь когда я к тебе приехала. К сожалению она убывающая, поэтому глубокого смысла не будет.";
  }

  drawQuestion();
}

function initSheetScratchCanvas(wrapper, canvas, fillColor = "#fefaee") {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const rect = wrapper.getBoundingClientRect();
  const w = Math.max(220, Math.round(rect.width));
  const h = Math.max(36, Math.round(rect.height));

  canvas.width = w;
  canvas.height = h;
  canvas.style.width = `${w}px`;
  canvas.style.height = `${h}px`;

  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = fillColor;
  ctx.fillRect(0, 0, w, h);

  let drawing = false;
  let lastPt = null;

  function getLocalPt(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / Math.max(1, r.width)) * canvas.width,
      y: ((e.clientY - r.top) / Math.max(1, r.height)) * canvas.height
    };
  }

  function eraseCircle(pt) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 18, 0, Math.PI * 2);
    ctx.fill();
  }

  function eraseStroke(a, b) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 36;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  canvas.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    drawing = true;
    canvas.setPointerCapture(e.pointerId);
    const pt = getLocalPt(e);
    lastPt = pt;
    eraseCircle(pt);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!drawing) return;
    const pt = getLocalPt(e);
    if (lastPt) {
      eraseStroke(lastPt, pt);
    } else {
      eraseCircle(pt);
    }
    lastPt = pt;
  });

  function stop() {
    drawing = false;
    lastPt = null;
  }

  canvas.addEventListener("pointerup", stop);
  canvas.addEventListener("pointercancel", stop);
}

function renderConfessionSheetScratch() {
  modalTitle.textContent = "";
  modalText.textContent = "ну все, свободен, гуляй";
  modalMedia.innerHTML = `
    <div
      id="day3LetterScratchWrap"
      style="
        position: relative;
        width: 100%;
        max-width: 440px;
        margin: 4px auto 8px;
        overflow: hidden;
      "
    >
      <div style="
        padding: 8px 10px;
        font-family: Georgia, 'Times New Roman', serif;
        font-size: 0.94rem;
        line-height: 1.55;
        color: #3d1814;
        text-align: center;
        white-space: pre-line;
        user-select: none;
      ">${CONFESSION_LETTER}</div>

      <canvas
        id="day3SheetScratchCanvas"
        style="
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          cursor: pointer;
          touch-action: none;
        "
      ></canvas>
    </div>
  `;

  requestAnimationFrame(() => {
    const wrap = document.getElementById("day3LetterScratchWrap");
    const canvas = document.getElementById("day3SheetScratchCanvas");
    if (wrap && canvas) initSheetScratchCanvas(wrap, canvas, "#fefaee");
  });
}

function renderDay3Challenge() {
  modalText.textContent = "";

  function renderStep1() {
    modalTitle.textContent = "1. Удиви меня, скинь мне фотку какую-то";
    modalMedia.innerHTML = `
      <div style="max-width: 340px; margin: 4px auto 0; text-align: center;">
        <button
          id="day3PhotoBtn"
          type="button"
          class="deal-no-grow"
          style="
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            padding: 9px 14px;
            border-radius: 8px;
            border: 1.5px solid #b8423b;
            background: #b8423b;
            color: #fffaf0;
            font-weight: 700;
            font-size: 0.9rem;
            cursor: pointer;
          "
        >Клянусь что отправил</button>
      </div>
    `;

    document.getElementById("day3PhotoBtn").addEventListener("click", renderStep2);
  }

  function renderStep2() {
    modalTitle.textContent = "2. Кто из нас самый умный";
    modalMedia.innerHTML = `
      <div style="max-width: 340px; margin: 4px auto 0; text-align: center;">
        <button
          type="button"
          class="day3-smart-btn deal-no-grow"
          style="
            display: block;
            width: 100%;
            margin: 6px 0;
            padding: 8px 12px;
            border-radius: 7px;
            border: 1.5px solid #b8423b;
            background: #fffaf0;
            color: #3d1814;
            font-weight: 700;
            font-size: 0.88rem;
            cursor: pointer;
          "
        >ты моя королева</button>
        <button
          type="button"
          class="day3-smart-btn deal-no-grow"
          style="
            display: block;
            width: 100%;
            margin: 6px 0;
            padding: 8px 12px;
            border-radius: 7px;
            border: 1.5px solid #b8423b;
            background: #fffaf0;
            color: #3d1814;
            font-weight: 700;
            font-size: 0.88rem;
            cursor: pointer;
          "
        >конечно же ты</button>
      </div>
    `;

    modalMedia.querySelectorAll(".day3-smart-btn").forEach((btn) => {
      btn.addEventListener("click", renderStep3);
    });
  }

  function renderStep3(feedbackMsg = "") {
    const currentVal = Number(document.getElementById("day3RatingRange")?.value ?? 5);
    const ticksHtml = Array.from({ length: 10 }, (_, idx) => {
      const n = idx + 1;
      const isEnd = n === 1 || n === 10;
      return `
        <span style="
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 10%;
        ">
          <span style="
            display: block;
            width: ${isEnd ? "2.5px" : "2px"};
            height: ${isEnd ? "16px" : "11px"};
            background: #d93829;
            border-radius: 2px;
          "></span>
          <span style="
            margin-top: 2px;
            font-size: 0.7rem;
            font-weight: 700;
            color: #d93829;
            line-height: 1;
          ">${n}</span>
        </span>
      `;
    }).join("");

    modalTitle.textContent = "3. Оцени как тебе мой календарь от 1 до 10";
    modalMedia.innerHTML = `
      <div style="max-width: 360px; margin: 4px auto 0; text-align: center;">
        <div style="font-size: 0.9rem; font-weight: 700; color: #9e2d27; margin-bottom: 6px;">
          Оценка: <span id="day3RatingValue">${currentVal}</span> / 10
        </div>

        <div style="position: relative; padding: 2px 4px 0;">
          <div style="
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            position: relative;
          ">
            <div style="
              position: absolute;
              left: 5%;
              right: 5%;
              top: 5px;
              height: 2.5px;
              background: #d93829;
              pointer-events: none;
            "></div>
            ${ticksHtml}
          </div>

          <input
            id="day3RatingRange"
            type="range"
            min="1"
            max="10"
            step="1"
            value="${currentVal}"
            class="deal-no-grow"
            style="
              width: 100%;
              margin: 6px 0 8px;
              accent-color: #d93829;
              cursor: pointer;
            "
          />
        </div>

        <button
          id="day3ConfirmBtn"
          type="button"
          class="deal-no-grow"
          style="
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            padding: 8px 14px;
            border-radius: 8px;
            border: 1.5px solid #b8423b;
            background: #b8423b;
            color: #fffaf0;
            font-weight: 700;
            font-size: 0.88rem;
            cursor: pointer;
          "
        >Подтвердить</button>

        <p id="day3Feedback" style="
          min-height: 20px;
          margin-top: 7px;
          font-size: 0.86rem;
          font-weight: 700;
          color: #9e2d27;
        ">${feedbackMsg}</p>
      </div>
    `;

    const rangeEl = document.getElementById("day3RatingRange");
    const valEl = document.getElementById("day3RatingValue");
    const feedbackEl = document.getElementById("day3Feedback");

    rangeEl.addEventListener("input", () => {
      valEl.textContent = rangeEl.value;
      feedbackEl.textContent = "";
    });

    document.getElementById("day3ConfirmBtn").addEventListener("click", () => {
      const score = Number(rangeEl.value);
      if (score < 10) {
        feedbackEl.textContent = "Подумай ещё раз";
      } else {
        renderConfessionSheetScratch();
      }
    });
  }

  renderStep1();
}

function renderDay4Hangman() {
  const secret = DAY4_HANGMAN_WORD.trim().toUpperCase().replace(/Ё/g, "Е");
  const maxMistakes = 6;
  const guessed = new Set();
  let mistakes = 0;

  const rows = [
    ["Й", "Ц", "У", "К", "Е", "Н", "Г", "Ш", "Щ", "З", "Х"],
    ["Ф", "Ы", "В", "А", "П", "Р", "О", "Л", "Д", "Ж", "Э"],
    ["Я", "Ч", "С", "М", "И", "Т", "Ь", "Б", "Ю"]
  ];

  function getGallowsSvg(errCount) {
    return `
      <svg viewBox="0 0 140 115" style="width: 112px; height: 92px; display: block; margin: 0 auto 4px;">
        <line x1="15" y1="106" x2="85" y2="106" stroke="#5b2822" stroke-width="3.5" stroke-linecap="round" />
        <line x1="35" y1="106" x2="35" y2="12" stroke="#5b2822" stroke-width="3.5" stroke-linecap="round" />
        <line x1="35" y1="12" x2="96" y2="12" stroke="#5b2822" stroke-width="3.5" stroke-linecap="round" />
        <line x1="35" y1="28" x2="52" y2="12" stroke="#5b2822" stroke-width="3" stroke-linecap="round" />
        <line x1="96" y1="12" x2="96" y2="25" stroke="#9e2d27" stroke-width="2.5" stroke-linecap="round" />

        ${errCount >= 1 ? `<circle cx="96" cy="36" r="10" fill="none" stroke="#b8423b" stroke-width="3" />` : ""}
        ${errCount >= 2 ? `<line x1="96" y1="46" x2="96" y2="74" stroke="#b8423b" stroke-width="3" stroke-linecap="round" />` : ""}
        ${errCount >= 3 ? `<line x1="96" y1="53" x2="80" y2="66" stroke="#b8423b" stroke-width="3" stroke-linecap="round" />` : ""}
        ${errCount >= 4 ? `<line x1="96" y1="53" x2="112" y2="66" stroke="#b8423b" stroke-width="3" stroke-linecap="round" />` : ""}
        ${errCount >= 5 ? `<line x1="96" y1="74" x2="82" y2="93" stroke="#b8423b" stroke-width="3" stroke-linecap="round" />` : ""}
        ${errCount >= 6 ? `<line x1="96" y1="74" x2="110" y2="93" stroke="#b8423b" stroke-width="3" stroke-linecap="round" />` : ""}
      </svg>
    `;
  }

  function isWordSolved() {
    for (const ch of secret) {
      if (/[А-Я]/.test(ch) && !guessed.has(ch)) return false;
    }
    return true;
  }

  function renderLoseScreen() {
    modalTitle.textContent = "Не угадал";
    modalText.textContent = "Ты как мог нахуй не угадать такое простое слово блять";
    modalMedia.innerHTML = `
      <div style="max-width: 340px; margin: 4px auto 6px; text-align: center;">
        ${getGallowsSvg(maxMistakes)}
        <button
          id="day4RetryBtn"
          type="button"
          class="deal-no-grow"
          style="
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            padding: 9px 14px;
            border-radius: 8px;
            border: 1.5px solid #b8423b;
            background: #b8423b;
            color: #fffaf0;
            font-weight: 700;
            font-size: 0.88rem;
            cursor: pointer;
          "
        >Попробовать заново</button>
      </div>
    `;

    document.getElementById("day4RetryBtn").addEventListener("click", () => {
      guessed.clear();
      mistakes = 0;
      drawGame();
    });
  }

  function renderPrizeScreen() {
    modalTitle.textContent = DAY4_PRIZE_TITLE;
    modalText.textContent = DAY4_PRIZE_TEXT;
    modalMedia.innerHTML = DAY4_PRIZE_IMAGE
      ? `
        <div style="max-width: 280px; margin: 4px auto 6px; text-align: center;">
          <img
            src="${DAY4_PRIZE_IMAGE}"
            alt="Приз"
            style="
              display: block;
              max-width: 100%;
              max-height: 170px;
              object-fit: contain;
              margin: 0 auto;
              border-radius: 8px;
            "
          />
        </div>
      `
      : "";
  }

  function drawGame() {
    modalTitle.textContent = "Виселица";
    modalText.textContent = "";

    const wordSlotsHtml = [...secret]
      .map((ch) => {
        if (!/[А-Я]/.test(ch)) {
          return `<span style="display:inline-block;width:10px;">${ch}</span>`;
        }
        const shown = guessed.has(ch) ? ch : "";
        return `
          <span style="
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 24px;
            height: 28px;
            margin: 0 2px;
            border-bottom: 2.5px solid #b8423b;
            font-weight: 800;
            font-size: 0.96rem;
            color: #3d1814;
          ">${shown}</span>
        `;
      })
      .join("");

    const keyboardHtml = rows
      .map(
        (row) => `
          <div style="display:flex;justify-content:center;gap:3px;margin-bottom:3px;">
            ${row
              .map((letter) => {
                const used = guessed.has(letter);
                const hit = used && secret.includes(letter);
                const miss = used && !secret.includes(letter);

                let bg = "#fffaf0";
                let border = "#b8423b";
                let color = "#3d1814";

                if (hit) {
                  bg = "#4d7c5b";
                  border = "#4d7c5b";
                  color = "#fffaf0";
                } else if (miss) {
                  bg = "rgba(90, 25, 22, 0.12)";
                  border = "rgba(90, 25, 22, 0.25)";
                  color = "rgba(61, 24, 20, 0.45)";
                }

                return `
                  <button
                    type="button"
                    class="hangman-key deal-no-grow"
                    data-letter="${letter}"
                    ${used ? "disabled" : ""}
                    style="
                      width: 25px;
                      height: 26px;
                      padding: 0;
                      border-radius: 5px;
                      border: 1.5px solid ${border};
                      background: ${bg};
                      color: ${color};
                      font-weight: 700;
                      font-size: 0.76rem;
                      cursor: ${used ? "default" : "pointer"};
                      text-decoration: ${miss ? "line-through" : "none"};
                    "
                  >${letter}</button>
                `;
              })
              .join("")}
          </div>
        `
      )
      .join("");

    modalMedia.innerHTML = `
      <div style="max-width: 360px; margin: 0 auto; text-align: center;">
        ${getGallowsSvg(mistakes)}
        <div style="margin: 2px 0 6px;">${wordSlotsHtml}</div>
        <div style="font-size: 0.75rem; color: #5b2822; margin-bottom: 6px; line-height: 1.3;">
          ${DAY4_HANGMAN_HINT}  <b>${maxMistakes - mistakes}</b> из ${maxMistakes}
        </div>
        <div>${keyboardHtml}</div>
      </div>
    `;

    modalMedia.querySelectorAll(".hangman-key").forEach((btn) => {
      btn.addEventListener("click", () => {
        const letter = btn.getAttribute("data-letter");
        if (!letter || guessed.has(letter)) return;
        guessed.add(letter);

        if (!secret.includes(letter)) {
          mistakes += 1;
          if (mistakes >= maxMistakes) {
            renderLoseScreen();
            return;
          }
        } else if (isWordSolved()) {
          renderPrizeScreen();
          return;
        }

        drawGame();
      });
    });
  }

  drawGame();
}

function renderDay5Capsule() {
  modalTitle.textContent = "Капсула на будущее";
  modalText.textContent = "Напиши что ты хочешь сделать когда мы встретимся";

  modalMedia.innerHTML = `
    <div style="max-width: 350px; margin: 4px auto 0; text-align: center;">
      <textarea
        id="day5CapsuleInput"
        rows="3"
        placeholder="Например: выпить пива"
        class="deal-no-grow"
        style="
          width: 100%;
          box-sizing: border-box;
          padding: 8px 10px;
          border-radius: 8px;
          border: 1.5px solid #b8423b;
          background: #fffaf0;
          color: #3d1814;
          font-family: inherit;
          font-size: 0.86rem;
          line-height: 1.35;
          resize: none;
        "
      ></textarea>

      <button
        id="day5SendTgBtn"
        type="button"
        class="deal-no-grow"
        style="
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          margin-top: 8px;
          padding: 9px 14px;
          border-radius: 8px;
          border: 1.5px solid #b8423b;
          background: #b8423b;
          color: #fffaf0;
          font-weight: 700;
          font-size: 0.88rem;
          cursor: pointer;
        "
      >Отправить в Telegram</button>

      <button
        id="day5CopyBtn"
        type="button"
        class="deal-no-grow"
        style="
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          margin-top: 6px;
          padding: 7px 12px;
          border-radius: 8px;
          border: 1.5px solid #b8423b;
          background: #fffaf0;
          color: #3d1814;
          font-weight: 700;
          font-size: 0.82rem;
          cursor: pointer;
        "
      >Скопировать текст</button>

      <p id="day5CapsuleStatus" style="
        min-height: 18px;
        margin-top: 6px;
        font-size: 0.8rem;
        font-weight: 700;
        color: #9e2d27;
      "></p>
    </div>
  `;

  const inputEl = document.getElementById("day5CapsuleInput");
  const sendBtn = document.getElementById("day5SendTgBtn");
  const copyBtn = document.getElementById("day5CopyBtn");
  const statusEl = document.getElementById("day5CapsuleStatus");

  function buildMessage() {
    const wish = (inputEl?.value || "").trim();
    return `Капсула на будущее (окошко №5): ${wish}`;
  }

  sendBtn.addEventListener("click", () => {
    const wish = (inputEl?.value || "").trim();
    if (!wish) {
      statusEl.textContent = "Сначала напиши желание";
      return;
    }
    const url = `https://t.me/${encodeURIComponent(DAY5_TG_USERNAME)}?text=${encodeURIComponent(buildMessage())}`;
    statusEl.textContent = "Открываю Telegram — нажми отправить там";
    window.open(url, "_blank", "noopener,noreferrer");
  });

  copyBtn.addEventListener("click", async () => {
    const wish = (inputEl?.value || "").trim();
    if (!wish) {
      statusEl.textContent = "Сначала напиши желание";
      return;
    }
    const msg = buildMessage();
    try {
      await navigator.clipboard.writeText(msg);
      statusEl.textContent = "Скопировано";
    } catch {
      statusEl.textContent = "Не удалось скопировать автоматически";
    }
  });
}

function renderDay7Nothing() {
  modalTitle.textContent = "Окошко №7";
  modalText.textContent = "";
  modalMedia.innerHTML = `
    <div style="max-width: 320px; margin: 6px auto 0; text-align: center;">
      <button
        id="day7NothingBtn"
        type="button"
        class="deal-no-grow"
        style="
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          padding: 10px 16px;
          border-radius: 8px;
          border: 1.5px solid #b8423b;
          background: #b8423b;
          color: #fffaf0;
          font-weight: 700;
          font-size: 0.92rem;
          cursor: pointer;
        "
      >Ничего</button>
      <p id="day7NothingMsg" style="
        min-height: 24px;
        margin-top: 10px;
        font-size: 0.88rem;
        font-weight: 700;
        line-height: 1.35;
        color: #3d1814;
      "></p>
    </div>
  `;

  document.getElementById("day7NothingBtn").addEventListener("click", () => {
    const msgEl = document.getElementById("day7NothingMsg");
    if (msgEl) msgEl.textContent = DAY7_NOTHING_REPLY;
  });
}

function renderDay9Safe() {
  modalTitle.textContent = "Взломай сейф";
  modalText.textContent = "";

  const totalRiddles = 4;
  let currentStep = 0;
  const collectedDigits = ["_", "_", "_", "_"];

  const riddles = [
    {
      title: "1. Сколько зебр у нас в комнате?",
      desc: "Внимательно осмотрись вокруг.",
      answer: "0"
    },
    {
      title: "2. Логическая задача",
      desc: "У тебя 3 коробки: в одной только красные шары, во второй только синие, в третьей - перемешаны. Все таблички перепутаны! Ты достаешь 1 шар из коробки смешанных и он красный. Сколько коробок еще нужно открыть, чтобы точно подписать все три?",
      answer: "1"
    },
    {
      title: "3. Слова и буквы",
      desc: "Количество букв в слове КОТ + количество лап у собаки = количество пальцев на одной руке у человека. Сколько будет?",
      answer: "2"
    },
    {
      title: "4. Первая буква твоего имени",
      desc: "Догадайся сам.",
      answer: "1"
    }
  ];

  function showInsideSafe() {
    modalTitle.textContent = "Сейф открыт";
    modalMedia.innerHTML = `
      <div style="max-width: 370px; margin: 0 auto; text-align: center;">
        <img
          src="${DAY9_MIRROR_IMAGE}"
          alt="Зеркало"
          style="
            display: block;
            width: 150px;
            height: 215px;
            object-fit: cover;
            margin: 0 auto 10px;
            border: none;
            outline: none;
            box-shadow: none;
            border-radius: 0;
          "
        />

        <div style="
          margin-top: 4px;
          font-family: Georgia, serif;
          font-size: 1rem;
          font-weight: 700;
          color: #3d1814;
        ">
          Самое дорогое что у меня есть
        </div>
      </div>
    `;
  }

  function drawSafeScreen() {
    if (currentStep >= totalRiddles) {
      showInsideSafe();
      return;
    }

    const r = riddles[currentStep];

    const slotsHtml = collectedDigits
      .map(
        (d) => `
          <span style="
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 36px;
            height: 44px;
            margin: 0 3px;
            border: 2px solid #b8423b;
            border-radius: 8px;
            background: #ffe8cc;
            font-weight: 800;
            font-size: 1.25rem;
            color: #3d1814;
            box-shadow: inset 0 2px 4px rgba(0,0,0,0.15);
          ">${d}</span>
        `
      )
      .join("");

    modalMedia.innerHTML = `
      <div style="max-width: 370px; margin: 0 auto; text-align: center;">
        <div style="display: flex; justify-content: center; margin-bottom: 10px;">
          ${slotsHtml}
        </div>

        <div style="
          padding: 10px 12px;
          border-radius: 10px;
          background: rgba(184, 66, 59, 0.08);
          border: 1.5px solid #b8423b;
          margin-bottom: 10px;
        ">
          <span style="font-size: 0.7rem; font-weight: 800; color: #b8423b; text-transform: uppercase;">Загадка ${currentStep + 1} из 4</span>
          <h4 style="margin: 3px 0 5px; font-size: 0.9rem; color: #3d1814; line-height: 1.25;">${r.title}</h4>
          <p style="margin: 0; font-size: 0.8rem; color: #5b2822; line-height: 1.35;">${r.desc}</p>
        </div>

        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 5px; max-width: 260px; margin: 0 auto;">
          ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
            .map(
              (num) => `
                <button
                  type="button"
                  class="safe-num-btn deal-no-grow"
                  data-num="${num}"
                  style="
                    width: 44px;
                    height: 36px;
                    border-radius: 6px;
                    border: 1.5px solid #b8423b;
                    background: #fffaf0;
                    color: #3d1814;
                    font-weight: 800;
                    font-size: 0.95rem;
                    cursor: pointer;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                  "
                >${num}</button>
              `
            )
            .join("")}
        </div>
        <p id="safeStatus" style="min-height: 18px; margin-top: 6px; font-size: 0.8rem; font-weight: 700; color: #9e2d27;"></p>
      </div>
    `;

    modalMedia.querySelectorAll(".safe-num-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pressed = btn.getAttribute("data-num");
        const statusEl = document.getElementById("safeStatus");

        if (pressed === r.answer) {
          collectedDigits[currentStep] = pressed;
          currentStep += 1;
          drawSafeScreen();
        } else if (statusEl) {
          statusEl.textContent = "Не то, попробуй ещё раз";
          setTimeout(() => {
            if (statusEl) statusEl.textContent = "";
          }, 1500);
        }
      });
    });
  }

  drawSafeScreen();
}

function getPaperStripSvg(isChosen) {
  const fill = isChosen ? "#f2d399" : "#f5e6c8";
  const stroke = isChosen ? "#9e2d27" : "#8c5a32";
  return `
    <svg viewBox="0 0 26 78" style="width: 22px; height: 66px; display: block; margin: 0 auto 6px;">
      <polygon
        points="4,2 22,2 23,26 21,52 23,76 3,76 5,52 3,26"
        fill="${fill}"
        stroke="${stroke}"
        stroke-width="1.6"
        stroke-linejoin="round"
      />
    </svg>
  `;
}

function renderDay10Predictions() {
  modalTitle.textContent = "";
  modalText.textContent = "";

  let chosenIdx = null;

  function drawLeaves() {
    const ballsHtml = DAY10_PREDICTIONS.map((pred, idx) => {
      const isChosen = chosenIdx === idx;
      const isDimmed = chosenIdx !== null && !isChosen;

      return `
        <button
          type="button"
          class="day10-leaf-btn deal-no-grow"
          data-idx="${idx}"
          style="
            flex: 1 1 0;
            padding: 6px 4px;
            border: none;
            outline: none;
            background: transparent;
            color: #3d1814;
            cursor: pointer;
            opacity: ${isDimmed ? "0.5" : "1"};
            text-align: center;
          "
        >
          ${getPaperStripSvg(isChosen)}
          <div style="font-size: 0.78rem; font-weight: 800; color: #3d1814;">
            Листик ${idx + 1}
          </div>
        </button>
      `;
    }).join("");

    const noteHtml =
      chosenIdx !== null
        ? `
          <p style="
            margin-top: 12px;
            font-family: Georgia, 'Times New Roman', serif;
            font-size: 0.9rem;
            font-weight: 700;
            line-height: 1.45;
            color: #3d1814;
            text-align: center;
          ">${DAY10_PREDICTIONS[chosenIdx]}</p>
        `
        : "";

    modalMedia.innerHTML = `
      <div style="max-width: 340px; margin: 8px auto 0;">
        <div style="display: flex; gap: 10px; justify-content: center; align-items: flex-end;">
          ${ballsHtml}
        </div>
        ${noteHtml}
      </div>
    `;

    modalMedia.querySelectorAll(".day10-leaf-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        chosenIdx = Number(btn.getAttribute("data-idx"));
        drawLeaves();
      });
    });
  }

  drawLeaves();
}

function renderDay11LoveReset() {
  clearDay11Timer();
  modalTitle.textContent = "";
  modalText.textContent = "";

  function showResetButton() {
    modalMedia.innerHTML = `
      <div style="max-width: 280px; margin: 22px auto 0; text-align: center;">
        <button
          id="day11StartResetBtn"
          type="button"
          class="deal-no-grow"
          style="
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            padding: 10px 14px;
            border-radius: 8px;
            border: 1.5px solid #9e2d27;
            background: #c92a2a;
            color: #fffaf0;
            font-weight: 800;
            font-size: 0.92rem;
            cursor: pointer;
          "
        >Нажми на кнопку</button>
      </div>
    `;

    document.getElementById("day11StartResetBtn").addEventListener("click", startCountdown);
  }

  function showResetError() {
    clearDay11Timer();
    modalTitle.textContent = "";
    modalText.textContent = "";
    modalMedia.innerHTML = `
      <div style="max-width: 320px; margin: 18px auto 8px; text-align: center;">
        <div style="
          font-family: monospace;
          font-size: 1.05rem;
          font-weight: 800;
          color: #3d1814;
        ">${DAY11_RESET_ERROR_TITLE}</div>
        <div style="
          margin-top: 6px;
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 0.92rem;
          font-weight: 700;
          color: #3d1814;
        ">${DAY11_RESET_ERROR_TEXT}</div>
      </div>
    `;
  }

  function startCountdown() {
    clearDay11Timer();
    let current = 60;

    modalMedia.innerHTML = `
      <div style="max-width: 320px; margin: 12px auto 0; text-align: center;">
        <div style="
          font-size: 0.92rem;
          font-weight: 800;
          color: #3d1814;
          margin-bottom: 4px;
        ">${DAY11_RESET_LABEL}</div>
        <div
          id="day11CountdownNum"
          style="
            font-family: monospace;
            font-size: 2.2rem;
            font-weight: 900;
            color: #c92a2a;
            line-height: 1.1;
            margin: 4px 0;
          "
        >${String(current).padStart(2, "0")}</div>
      </div>
    `;

    day11IntervalId = setInterval(() => {
      current -= 1;
      const numEl = document.getElementById("day11CountdownNum");
      if (numEl) {
        numEl.textContent = String(Math.max(1, current)).padStart(2, "0");
      }

      if (current <= 1) {
        clearDay11Timer();
        animTimers.push(
          setTimeout(() => {
            showResetError();
          }, 550)
        );
      }
    }, 110);
  }

  showResetButton();
}

function renderDay12SmartMeter() {
  modalTitle.textContent = "Насколько ты сегодня умничка";
  modalText.textContent = "";

  const bonusPercents = [142, 200, 300, 777, 1000, -5, 101, 404];
  let lastPercent = null;

  modalMedia.innerHTML = `
    <div style="max-width: 320px; margin: 14px auto 0; text-align: center;">
      <div
        id="day12PercentValue"
        style="
          font-family: monospace;
          font-size: 2.4rem;
          font-weight: 900;
          color: #c92a2a;
          line-height: 1.1;
          min-height: 46px;
          margin-bottom: 14px;
        "
      >—</div>

      <button
        id="day12MeasureBtn"
        type="button"
        class="deal-no-grow"
        style="
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          padding: 9px 14px;
          border-radius: 8px;
          border: 1.5px solid #b8423b;
          background: #b8423b;
          color: #fffaf0;
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
        "
      >Проверить уровень</button>
    </div>
  `;

  const percentEl = document.getElementById("day12PercentValue");
  const btnEl = document.getElementById("day12MeasureBtn");

  btnEl.addEventListener("click", () => {
    let nextPercent;
    do {
      if (Math.random() < 0.35) {
        nextPercent = bonusPercents[Math.floor(Math.random() * bonusPercents.length)];
      } else {
        nextPercent = Math.floor(Math.random() * 101);
      }
    } while (nextPercent === lastPercent);
    lastPercent = nextPercent;

    percentEl.textContent = `${nextPercent}%`;
    btnEl.textContent = "Проверить ещё раз";
  });
}

function renderDay13Contract() {
  modalTitle.textContent = "";
  modalText.textContent = "";

  let signedDataUrl = "";
  let isSubmitted = false;

  function drawView() {
    const textColor = isSubmitted ? "#3d1814" : "#fefaee";

    modalMedia.innerHTML = `
      <div style="max-width: 340px; margin: 4px auto 0; text-align: center;">
        <p style="
          margin: 0 0 10px;
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 0.88rem;
          font-weight: 700;
          line-height: 1.45;
          color: ${textColor};
        ">${DAY13_CONTRACT_TEXT}</p>

        ${
          !isSubmitted
            ? `
              <div style="
                width: 260px;
                margin: 0 auto 10px;
                padding: 8px;
                border: 1.5px dashed #b8423b;
                border-radius: 10px;
                background: rgba(255, 250, 240, 0.45);
                box-sizing: border-box;
              ">
                <div style="
                  font-size: 0.76rem;
                  font-weight: 700;
                  color: #9e2d27;
                  margin-bottom: 4px;
                ">${DAY13_SIGN_PROMPT}</div>

                <canvas
                  id="day13SignCanvas"
                  width="240"
                  height="110"
                  class="deal-no-grow"
                  style="
                    display: block;
                    width: 240px;
                    height: 110px;
                    margin: 0 auto;
                    background: transparent;
                    border: none;
                    outline: none;
                    cursor: crosshair;
                    touch-action: none;
                  "
                ></canvas>
              </div>

              <div style="display: flex; gap: 8px; max-width: 260px; margin: 0 auto;">
                <button
                  id="day13ClearBtn"
                  type="button"
                  class="deal-no-grow"
                  style="
                    flex: 1 1 0;
                    padding: 8px 10px;
                    border-radius: 8px;
                    border: 1.5px solid #b8423b;
                    background: #fffaf0;
                    color: #3d1814;
                    font-weight: 700;
                    font-size: 0.84rem;
                    cursor: pointer;
                  "
                >Стереть</button>

                <button
                  id="day13DoneBtn"
                  type="button"
                  class="deal-no-grow"
                  style="
                    flex: 1 1 0;
                    padding: 8px 10px;
                    border-radius: 8px;
                    border: 1.5px solid #b8423b;
                    background: #b8423b;
                    color: #fffaf0;
                    font-weight: 700;
                    font-size: 0.84rem;
                    cursor: pointer;
                  "
                >Готово</button>
              </div>
            `
            : `
              <img
                src="${signedDataUrl}"
                alt="Подпись"
                style="
                  display: block;
                  width: 240px;
                  height: 110px;
                  object-fit: contain;
                  margin: 6px auto 0;
                  border: none;
                  outline: none;
                  box-shadow: none;
                "
              />
            `
        }
      </div>
    `;

    if (!isSubmitted) {
      const canvas = document.getElementById("day13SignCanvas");
      const clearBtn = document.getElementById("day13ClearBtn");
      const doneBtn = document.getElementById("day13DoneBtn");
      const ctx = canvas.getContext("2d");

      ctx.strokeStyle = "#3d1814";
      ctx.lineWidth = 2.6;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      let drawing = false;
      let lastPt = null;

      function getPt(e) {
        const r = canvas.getBoundingClientRect();
        return {
          x: ((e.clientX - r.left) / Math.max(1, r.width)) * canvas.width,
          y: ((e.clientY - r.top) / Math.max(1, r.height)) * canvas.height
        };
      }

      canvas.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        drawing = true;
        canvas.setPointerCapture(e.pointerId);
        lastPt = getPt(e);
        ctx.beginPath();
        ctx.arc(lastPt.x, lastPt.y, 1.3, 0, Math.PI * 2);
        ctx.fillStyle = "#3d1814";
        ctx.fill();
      });

      canvas.addEventListener("pointermove", (e) => {
        if (!drawing) return;
        const pt = getPt(e);
        ctx.beginPath();
        ctx.moveTo(lastPt.x, lastPt.y);
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();
        lastPt = pt;
      });

      function stopDraw() {
        drawing = false;
        lastPt = null;
      }

      canvas.addEventListener("pointerup", stopDraw);
      canvas.addEventListener("pointercancel", stopDraw);

      clearBtn.addEventListener("click", () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      });

      doneBtn.addEventListener("click", () => {
        signedDataUrl = canvas.toDataURL("image/png");
        isSubmitted = true;
        drawView();
      });
    }
  }

  drawView();
}

function renderDay14Captcha() {
  modalTitle.textContent = "Докажи, что ты не робот";
  modalText.textContent = "";

  const captchaWord = "Я_пРоСпАл_Но_Я_лЮбЛю";
  let step = 1;

  function drawStep(errorMsg = "") {
    if (step === 1) {
      modalMedia.innerHTML = `
        <div style="max-width: 340px; margin: 6px auto 0; text-align: center;">
          <p style="font-size: 0.8rem; color: #5b2822; margin-bottom: 8px;">
            Этап 1 из 3. Перепиши текст <b>точью-в-точь</b> (учитывая большие и маленькие буквы):
          </p>
          <div style="
            padding: 10px 12px;
            margin-bottom: 10px;
            border: 1.5px dashed #b8423b;
            border-radius: 8px;
            background: rgba(184, 66, 59, 0.08);
            font-family: monospace;
            font-size: 0.96rem;
            font-weight: 800;
            letter-spacing: 1px;
            color: #3d1814;
            transform: rotate(-1.5deg);
            user-select: none;
            text-decoration: line-through rgba(184, 66, 59, 0.45);
          ">${captchaWord}</div>

          <input
            id="day14Input"
            type="text"
            autocomplete="off"
            placeholder="Введи сюда..."
            class="deal-no-grow"
            style="
              width: 100%;
              box-sizing: border-box;
              padding: 8px 10px;
              border-radius: 8px;
              border: 1.5px solid #b8423b;
              background: #fffaf0;
              color: #3d1814;
              font-size: 0.88rem;
              text-align: center;
            "
          />

          <button
            id="day14CheckBtn"
            type="button"
            class="deal-no-grow"
            style="
              width: 100%;
              margin-top: 8px;
              padding: 9px 14px;
              border-radius: 8px;
              border: 1.5px solid #b8423b;
              background: #b8423b;
              color: #fffaf0;
              font-weight: 700;
              font-size: 0.88rem;
              cursor: pointer;
            "
          >Проверить</button>

          <p style="min-height: 18px; margin-top: 6px; font-size: 0.8rem; font-weight: 700; color: #9e2d27;">${errorMsg}</p>
        </div>
      `;

      document.getElementById("day14CheckBtn").addEventListener("click", () => {
        const val = document.getElementById("day14Input").value.trim();
        if (val === captchaWord) {
          step = 2;
          drawStep();
        } else {
          drawStep("Ошибка. Ты точно не бот? Проверь регистр и подчёркивания.");
        }
      });
      return;
    }

    if (step === 2) {
      modalMedia.innerHTML = `
        <div style="max-width: 340px; margin: 6px auto 0; text-align: center;">
          <p style="font-size: 0.8rem; color: #5b2822; margin-bottom: 8px;">
            Этап 2 из 3. Проверка на интеллект:
          </p>
          <p style="font-size: 0.94rem; font-weight: 700; color: #3d1814; margin-bottom: 10px; line-height: 1.35;">
            Если ты обгонишь того, кто бежит вторым, на каком месте ты окажешься? (цифрой)
          </p>

          <input
            id="day14Input"
            type="text"
            autocomplete="off"
            placeholder="Введи цифру..."
            class="deal-no-grow"
            style="
              width: 100%;
              box-sizing: border-box;
              padding: 8px 10px;
              border-radius: 8px;
              border: 1.5px solid #b8423b;
              background: #fffaf0;
              color: #3d1814;
              font-size: 0.92rem;
              text-align: center;
            "
          />

          <button
            id="day14CheckBtn"
            type="button"
            class="deal-no-grow"
            style="
              width: 100%;
              margin-top: 8px;
              padding: 9px 14px;
              border-radius: 8px;
              border: 1.5px solid #b8423b;
              background: #b8423b;
              color: #fffaf0;
              font-weight: 700;
              font-size: 0.88rem;
              cursor: pointer;
            "
          >Проверить</button>

          <p style="min-height: 18px; margin-top: 6px; font-size: 0.8rem; font-weight: 700; color: #9e2d27;">${errorMsg}</p>
        </div>
      `;

      document.getElementById("day14CheckBtn").addEventListener("click", () => {
        const val = document.getElementById("day14Input").value.trim().toLowerCase();
        if (val === "2" || val === "второе" || val === "втором") {
          step = 3;
          drawStep();
        } else {
          drawStep("Мимо. Подумай головой, а не как робот.");
        }
      });
      return;
    }

    if (step === 3) {
      modalMedia.innerHTML = `
        <div style="max-width: 340px; margin: 6px auto 0; text-align: center;">
          <p style="font-size: 0.8rem; color: #5b2822; margin-bottom: 8px;">
            Этап 3 из 3. Последняя проверка:
          </p>
          <p style="font-size: 0.94rem; font-weight: 700; color: #3d1814; margin-bottom: 10px; line-height: 1.35;">
            Напиши фразу, которая доказывает, что ты живой человек, а не нейросеть:
          </p>

          <input
            id="day14Input"
            type="text"
            autocomplete="off"
            placeholder="Подсказка: кто всегда прав?"
            class="deal-no-grow"
            style="
              width: 100%;
              box-sizing: border-box;
              padding: 8px 10px;
              border-radius: 8px;
              border: 1.5px solid #b8423b;
              background: #fffaf0;
              color: #3d1814;
              font-size: 0.88rem;
              text-align: center;
            "
          />

          <button
            id="day14CheckBtn"
            type="button"
            class="deal-no-grow"
            style="
              width: 100%;
              margin-top: 8px;
              padding: 9px 14px;
              border-radius: 8px;
              border: 1.5px solid #b8423b;
              background: #b8423b;
              color: #fffaf0;
              font-weight: 700;
              font-size: 0.88rem;
              cursor: pointer;
            "
          >Подтвердить</button>

          <p style="min-height: 18px; margin-top: 6px; font-size: 0.8rem; font-weight: 700; color: #9e2d27;">${errorMsg}</p>
        </div>
      `;

      document.getElementById("day14CheckBtn").addEventListener("click", () => {
        const val = document.getElementById("day14Input").value.trim().toLowerCase();
        if (val.includes("ты прав") || val.includes("ты всегда прав")) {
          step = 4;
          drawStep();
        } else {
          drawStep("Неубедительно. Попробуй написать «ты права».");
        }
      });
      return;
    }

    modalTitle.textContent = "Проверка пройдена";
    modalMedia.innerHTML = `
      <div style="max-width: 340px; margin: 12px auto 0; text-align: center;">
        <p style="font-size: 0.9rem; line-height: 1.45; color: #3d1814;">
          Поздравляю, ты успешно доказал, что ты человек (и что я всегда права). Заслужил обнимашку.
        </p>
      </div>
    `;
  }

  drawStep();
}

function renderDay15MagicBall() {
  modalTitle.textContent = "Магический шар";
  modalText.textContent = "Задай вопрос вслух и потряси шар";

  let lastIndex = -1;
  let isShaking = false;

  modalMedia.innerHTML = `
    <div style="max-width: 320px; margin: 8px auto 0; text-align: center;">
      <style>
        @keyframes day15BallShake {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          20% { transform: translate(-6px, -4px) rotate(-5deg); }
          40% { transform: translate(6px, 3px) rotate(5deg); }
          60% { transform: translate(-5px, 4px) rotate(-4deg); }
          80% { transform: translate(5px, -2px) rotate(3deg); }
        }
        .day15-ball-shake {
          animation: day15BallShake 0.45s ease-in-out;
        }
      </style>

      <div
        id="day15Ball"
        role="button"
        tabindex="0"
        aria-label="Потрясти магический шар"
        class="deal-no-grow"
        style="
          position: relative;
          width: 176px;
          height: 176px;
          margin: 0 auto 14px;
          border-radius: 50%;
          background: radial-gradient(circle at 32% 26%, #6e2624 0%, #341010 58%, #160505 100%);
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.35), inset 0 -10px 18px rgba(0, 0, 0, 0.55);
          cursor: pointer;
          user-select: none;
        "
      >
        <div style="
          position: absolute;
          top: 16px;
          left: 28px;
          width: 48px;
          height: 22px;
          border-radius: 50%;
          background: rgba(255, 250, 240, 0.22);
          transform: rotate(-28deg);
          pointer-events: none;
        "></div>
      </div>

      <button
        id="day15BallBtn"
        type="button"
        class="deal-no-grow"
        style="
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          padding: 9px 14px;
          border-radius: 8px;
          border: 1.5px solid #b8423b;
          background: #b8423b;
          color: #fffaf0;
          font-weight: 700;
          font-size: 0.88rem;
          cursor: pointer;
        "
      >Потрясти</button>

      <p
        id="day15BallAnswer"
        style="
          min-height: 24px;
          margin: 12px 0 0;
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 0.96rem;
          font-weight: 700;
          line-height: 1.4;
          color: #3d1814;
        "
      ></p>
    </div>
  `;

  const ballEl = document.getElementById("day15Ball");
  const answerEl = document.getElementById("day15BallAnswer");
  const btnEl = document.getElementById("day15BallBtn");

  function pickNextAnswer() {
    if (DAY15_BALL_ANSWERS.length === 1) return DAY15_BALL_ANSWERS[0];
    let idx = Math.floor(Math.random() * DAY15_BALL_ANSWERS.length);
    if (idx === lastIndex) {
      idx = (idx + 1) % DAY15_BALL_ANSWERS.length;
    }
    lastIndex = idx;
    return DAY15_BALL_ANSWERS[idx];
  }

  function shakeBall() {
    if (isShaking || !ballEl || !answerEl) return;
    isShaking = true;

    answerEl.textContent = "…";

    ballEl.classList.remove("day15-ball-shake");
    void ballEl.offsetWidth;
    ballEl.classList.add("day15-ball-shake");

    animTimers.push(
      setTimeout(() => {
        answerEl.textContent = pickNextAnswer();
        ballEl.classList.remove("day15-ball-shake");
        isShaking = false;
      }, 460)
    );
  }

  ballEl.addEventListener("click", shakeBall);
  ballEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      shakeBall();
    }
  });
  btnEl.addEventListener("click", shakeBall);
}

function renderDay16CatchHearts() {
  modalTitle.textContent = "Лови сердечки";
  modalText.textContent = `Собери ${DAY16_TARGET_SCORE} ♥, избегай 🥦`;
  modalMedia.innerHTML = `
    <div style="max-width:340px;margin:4px auto 0;text-align:center;">
      <div style="display:flex;justify-content:space-between;font-weight:800;font-size:0.86rem;margin-bottom:6px;">
        <span>Счёт: <span id="day16Score">0</span>/${DAY16_TARGET_SCORE}</span>
        <button id="day16Restart" type="button" class="deal-no-grow" style="border:1px solid #b8423b;background:#fffaf0;border-radius:6px;padding:2px 8px;cursor:pointer;">Рестарт</button>
      </div>
      <canvas id="day16Canvas" width="320" height="230" class="deal-no-grow" style="width:100%;border-radius:10px;border:1.5px solid #b8423b;background:#fffaf0;touch-action:none;"></canvas>
      <p id="day16Msg" style="min-height:20px;margin-top:6px;font-weight:700;color:#9e2d27;"></p>
    </div>
  `;
  const canvas = document.getElementById("day16Canvas");
  const ctx = canvas.getContext("2d");
  let score = 0, done = false, lastSpawn = 0, rafId = null;
  const items = [];

  const start = () => {
    if (rafId) cancelAnimationFrame(rafId);
    score = 0; done = false; items.length = 0;
    document.getElementById("day16Score").textContent = "0";
    document.getElementById("day16Msg").textContent = "";
    const loop = (t) => {
      if (done || !modalBackdrop.classList.contains("is-open")) return;
      if (t - lastSpawn > 620) {
        lastSpawn = t;
        items.push({ x: 24 + Math.random() * (canvas.width - 48), y: -20, vy: 1.7 + Math.random() * 1.4, bad: Math.random() < 0.28 });
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = "26px serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i]; it.y += it.vy;
        ctx.fillText(it.bad ? "🥦" : "♥", it.x, it.y);
        if (it.y > canvas.height + 24) items.splice(i, 1);
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
  };

  canvas.addEventListener("pointerdown", (e) => {
    if (done) return;
    const r = canvas.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * canvas.width;
    const y = ((e.clientY - r.top) / r.height) * canvas.height;
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      if (Math.hypot(it.x - x, it.y - y) < 26) {
        items.splice(i, 1);
        score = it.bad ? Math.max(0, score - 2) : score + 1;
        document.getElementById("day16Score").textContent = String(score);
        if (score >= DAY16_TARGET_SCORE) {
          done = true;
          document.getElementById("day16Msg").textContent = "Поймал. Умничка <3";
        }
        break;
      }
    }
  });
  document.getElementById("day16Restart").addEventListener("click", start);
  start();
}

function renderDay17TruthOrLie() {
  modalTitle.textContent = "Правда или ложь про меня";
  modalText.textContent = "";
  let idx = 0, okCount = 0;

  const draw = () => {
    if (idx >= DAY17_FACTS.length) {
      modalMedia.innerHTML = `<div style="text-align:center;margin-top:10px;"><p style="font-weight:800;font-size:1rem;">Результат: ${okCount}/${DAY17_FACTS.length}</p><p style="font-size:0.86rem;">Я в тебе и не сомневалась.</p></div>`;
      return;
    }
    const f = DAY17_FACTS[idx];
    modalMedia.innerHTML = `
      <div style="max-width:340px;margin:6px auto 0;text-align:center;">
        <div style="font-size:0.78rem;color:#9e2d27;font-weight:700;">Факт ${idx + 1} из ${DAY17_FACTS.length}</div>
        <p style="font-weight:700;margin:8px 0 12px;color:#3d1814;">${f.text}</p>
        <div style="display:flex;gap:8px;">
          <button type="button" class="day17-btn deal-no-grow" data-v="1" style="flex:1;padding:9px;border-radius:8px;border:1.5px solid #b8423b;background:#b8423b;color:#fffaf0;font-weight:700;cursor:pointer;">Правда</button>
          <button type="button" class="day17-btn deal-no-grow" data-v="0" style="flex:1;padding:9px;border-radius:8px;border:1.5px solid #b8423b;background:#fffaf0;color:#3d1814;font-weight:700;cursor:pointer;">Ложь</button>
        </div>
        <p id="day17Note" style="min-height:22px;margin-top:8px;font-size:0.82rem;font-weight:700;color:#3d1814;"></p>
      </div>
    `;
    modalMedia.querySelectorAll(".day17-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pick = btn.dataset.v === "1";
        if (pick === f.isTrue) okCount += 1;
        document.getElementById("day17Note").textContent = `${pick === f.isTrue ? "✓" : "✕"} ${f.note}`;
        animTimers.push(setTimeout(() => { idx += 1; draw(); }, 1100));
      });
    });
  };
  draw();
}

function renderDay18Puzzle() {
  modalTitle.textContent = "Пазл из фотки";
  modalText.textContent = "Тыкай по двум кусочкам, чтобы поменять их местами";
  const order = shuffleArray([0, 1, 2, 3, 4, 5, 6, 7, 8]);
  let sel = null;

  const draw = () => {
    const solved = order.every((v, i) => v === i);
    modalMedia.innerHTML = `
      <div style="max-width:270px;margin:6px auto 0;text-align:center;">
        <div style="display:grid;grid-template-columns:repeat(3,86px);gap:3px;justify-content:center;">
          ${order.map((tile, i) => {
            const bx = -(tile % 3) * 86;
            const by = -Math.floor(tile / 3) * 86;
            return `
              <button
                type="button"
                class="day18-tile deal-no-grow"
                data-i="${i}"
                style="
                  position:relative;
                  overflow:hidden;
                  width:86px;
                  height:86px;
                  padding:0;
                  border:2px solid ${sel === i ? "#d93829" : "#b8423b"};
                  border-radius:6px;
                  background:#fffaf0;
                  cursor:pointer;
                "
              >
                <img
                  src="${DAY18_PUZZLE_IMAGE}"
                  alt=""
                  style="
                    position:absolute;
                    left:${bx}px;
                    top:${by}px;
                    width:258px;
                    height:auto;
                    min-height:258px;
                    max-width:none;
                    object-fit:cover;
                    pointer-events:none;
                  "
                />
              </button>
            `;
          }).join("")}
        </div>
        <p style="min-height:20px;margin-top:8px;font-weight:700;color:#4d7c5b;">${solved ? "Красота." : ""}</p>
      </div>
    `;
    modalMedia.querySelectorAll(".day18-tile").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.i);
        if (sel === null) { sel = i; draw(); return; }
        [order[sel], order[i]] = [order[i], order[sel]];
        sel = null;
        draw();
      });
    });
  };
  draw();
}



function renderDay19BoredButton() {
  modalTitle.textContent = "Нажми, если скучно";
  modalText.textContent = "";
  let clicks = 0;
  modalMedia.innerHTML = `
    <div style="max-width:330px;margin:10px auto 0;text-align:center;">
      <button id="day19Btn" type="button" class="deal-no-grow" style="width:100%;padding:10px 14px;border-radius:8px;border:1.5px solid #b8423b;background:#b8423b;color:#fffaf0;font-weight:700;cursor:pointer;">Дать задание</button>
      <p id="day19Task" style="min-height:42px;margin-top:12px;font-family:Georgia,serif;font-weight:700;color:#3d1814;"></p>
      <div style="font-size:0.78rem;color:#5b2822;">Нажатий: <span id="day19Count">0</span></div>
    </div>
  `;
  document.getElementById("day19Btn").addEventListener("click", () => {
    clicks += 1;
    document.getElementById("day19Count").textContent = String(clicks);
    document.getElementById("day19Task").textContent = DAY19_BORED_TASKS[Math.floor(Math.random() * DAY19_BORED_TASKS.length)];
  });
}

function renderDay20Snake() {
  modalTitle.textContent = "Змейка с сюрпризом";
  modalText.textContent = `Собери ${DAY20_SNAKE_TARGET} яблок (стрелки на клавиатуре)`;
  modalMedia.innerHTML = `
    <div style="max-width:300px;margin:4px auto 0;text-align:center;">
      <div style="font-weight:800;font-size:0.84rem;margin-bottom:4px;">Очки: <span id="day20Score">0</span>/${DAY20_SNAKE_TARGET}</div>
      <canvas id="day20Canvas" width="240" height="240" class="deal-no-grow" style="border:1.5px solid #b8423b;border-radius:8px;background:#fffaf0;"></canvas>
      <p id="day20Msg" style="min-height:24px;margin-top:6px;font-weight:700;color:#3d1814;"></p>
    </div>
  `;
  const size = 12, cell = 20, ctx = document.getElementById("day20Canvas").getContext("2d");
  let snake = [{ x: 5, y: 6 }], dir = { x: 1, y: 0 }, score = 0, won = false;
  const randFood = () => ({ x: Math.floor(Math.random() * size), y: Math.floor(Math.random() * size) });
  let food = randFood();

  const onKey = (e) => {
    const map = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
    const m = map[e.key];
    if (m && (m[0] !== -dir.x || m[1] !== -dir.y)) { e.preventDefault(); dir = { x: m[0], y: m[1] }; }
  };
  document.addEventListener("keydown", onKey);

  const timerId = setInterval(() => {
    if (won || !modalBackdrop.classList.contains("is-open")) {
      document.removeEventListener("keydown", onKey);
      clearInterval(timerId);
      return;
    }
    const head = { x: (snake[0].x + dir.x + size) % size, y: (snake[0].y + dir.y + size) % size };
    if (snake.some((p) => p.x === head.x && p.y === head.y)) snake = [head];
    else snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
      score += 1;
      document.getElementById("day20Score").textContent = String(score);
      food = randFood();
      if (score >= DAY20_SNAKE_TARGET) {
        won = true;
        document.getElementById("day20Msg").textContent = DAY20_SNAKE_SECRET;
      }
    } else snake.pop();
    ctx.clearRect(0, 0, 240, 240);
    ctx.fillStyle = "#c92a2a"; ctx.fillRect(food.x * cell + 3, food.y * cell + 3, cell - 6, cell - 6);
    ctx.fillStyle = "#4d7c5b"; snake.forEach((p) => ctx.fillRect(p.x * cell + 1, p.y * cell + 1, cell - 2, cell - 2));
  }, 170);
}

function showEnvelopeAfterCrossword(item) {
  clearAnimTimers();

  modalDate.textContent = `Окошко №${item.num} · ${item.unlockDay} декабря`;
  modalTitle.textContent = "";
  modalMedia.innerHTML = "";
  modalText.textContent = "";
  modalLink.hidden = true;
  modalLink.href = "#";

  if (envelopeContentEl) envelopeContentEl.style.opacity = "0";
  if (envelopeBgImg) envelopeBgImg.src = ENVELOPE_SEALED;

  modalBackdrop.classList.add("is-open");
  modalBackdrop.setAttribute("aria-hidden", "false");

  animTimers.push(
    setTimeout(() => {
      if (envelopeBgImg) envelopeBgImg.src = ENVELOPE_OPENING;
    }, 450)
  );

  animTimers.push(
    setTimeout(() => {
      if (envelopeBgImg) envelopeBgImg.src = ENVELOPE_OPEN;
    }, 950)
  );

  animTimers.push(
    setTimeout(() => {
      modalTitle.textContent = DAY6_DONE_TITLE;
      modalText.textContent = DAY6_DONE_TEXT;
      if (envelopeContentEl) envelopeContentEl.style.opacity = "1";
    }, 1300)
  );
}

function openStandaloneCrosswordWindow(item) {
  const existing = document.getElementById("day6StandaloneBackdrop");
  if (existing) existing.remove();

  const mainWord = "ПАРАЛЛЕЛЕПИПЕД";
  const entries = [
    { num: 1,  row: 0,  answer: "ПЁС",      hitCol: 0, clue: "1 Строгий хозяин в доме сидит, да за домом глядит." },
    { num: 2,  row: 1,  answer: "ПАВЛИН",   hitCol: 1, clue: "2 Хвост распустит - словно веер, весь в глазах и переливах, ходит важно и красиво." },
    { num: 3,  row: 2,  answer: "КОРЕНЬ",   hitCol: 2, clue: "3 Есть и у дерева, и у зуба, и у слова." },
    { num: 4,  row: 3,  answer: "ОБЛАКО",   hitCol: 3, clue: "4 Плывёт по небу без крыльев и парусов." },
    { num: 5,  row: 4,  answer: "УГОЛ",     hitCol: 3, clue: "5 Место, куда часто отправляют провинившихся." },
    { num: 6,  row: 5,  answer: "ЛЕС",      hitCol: 0, clue: "6 Много деревьев вместе, где можно заблудиться." },
    { num: 7,  row: 6,  answer: "СНЕГ",     hitCol: 2, clue: "7 Зимой падает, а весной превращается в лужу." },
    { num: 8,  row: 7,  answer: "КАПЛЯ",    hitCol: 3, clue: "8 В море незаметна, в стакане - решающая." },
    { num: 9,  row: 8,  answer: "ТЕМНОТА",  hitCol: 1, clue: "9 Исчезает сразу, как только щёлкнешь выключателем." },
    { num: 10, row: 9,  answer: "ПЕСОК",    hitCol: 0, clue: "10 Состоит из миллионов крошечных зёрнышек." },
    { num: 11, row: 10, answer: "ЗИМА",     hitCol: 1, clue: "11 Время года, когда чаще всего хочется под плед." },
    { num: 12, row: 11, answer: "ПЕСНЯ",    hitCol: 0, clue: "12 В ней есть слова и мелодия, но нельзя потрогать." },
    { num: 13, row: 12, answer: "ВЕЧЕР",    hitCol: 1, clue: "13 Время суток между днём и ночью." },
    { num: 14, row: 13, answer: "ДОЖДЬ",    hitCol: 0, clue: "14 Идёт с неба, но ног не имеет." }
  ];

  let minCol = 0;
  let maxCol = 0;

  const cellMap = new Map();
  for (let r = 0; r < mainWord.length; r++) {
    cellMap.set(`${r},0`, {
      letter: mainWord[r],
      isMain: true,
      num: r + 1
    });
  }

  entries.forEach((entry) => {
    const cleanAns = entry.answer.replace(/Ё/g, "Е");
    for (let i = 0; i < cleanAns.length; i++) {
      const c = i - entry.hitCol;
      if (c < minCol) minCol = c;
      if (c > maxCol) maxCol = c;
      const key = `${entry.row},${c}`;
      if (!cellMap.has(key)) {
        cellMap.set(key, {
          letter: cleanAns[i],
          isMain: false,
          num: ""
        });
      }
    }
  });

  const gridRowsHtml = Array.from({ length: mainWord.length }, (_, r) => {
    const cells = [];
    for (let c = minCol; c <= maxCol; c++) {
      const info = cellMap.get(`${r},${c}`);
      if (!info) {
        cells.push(`<div style="width:24px;height:24px;"></div>`);
        continue;
      }
      cells.push(`
        <div style="position:relative;width:24px;height:24px;">
          ${
            info.num
              ? `<span style="position:absolute;top:1px;left:2px;font-size:0.54rem;font-weight:900;color:#9e2d27;z-index:2;pointer-events:none;line-height:1;">${info.num}</span>`
              : ""
          }
          <input
            type="text"
            maxlength="1"
            data-r="${r}"
            data-c="${c}"
            class="cw-standalone-cell"
            style="
              width: 24px;
              height: 24px;
              padding: 0;
              text-align: center;
              text-transform: uppercase;
              font-weight: 800;
              font-size: 0.82rem;
              line-height: 1;
              border-radius: 4px;
              border: 1.5px solid ${info.isMain ? "#9e2d27" : "#b8423b"};
              background: ${info.isMain ? "#ffe8cc" : "#fffaf0"};
              color: #3d1814;
              box-sizing: border-box;
            "
          />
        </div>
      `);
    }
    return `<div style="display:flex;justify-content:center;gap:2px;margin-bottom:2px;">${cells.join("")}</div>`;
  }).join("");

  const cluesHtml = entries
    .map((x) => `<div style="margin:3px 0;font-size:0.8rem;line-height:1.3;color:#3d1814;text-align:left;">${x.clue}</div>`)
    .join("");

  const backdrop = document.createElement("div");
  backdrop.id = "day6StandaloneBackdrop";
  backdrop.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 2000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    background: rgba(18, 6, 5, 0.78);
    backdrop-filter: blur(4px);
  `;

  backdrop.innerHTML = `
    <div style="
      position: relative;
      width: 100%;
      max-width: 820px;
      max-height: 90vh;
      overflow-y: auto;
      padding: 20px 22px;
      border-radius: 16px;
      background: #fffaf0;
      border: 2px solid #b8423b;
      box-shadow: 0 18px 44px rgba(0, 0, 0, 0.45);
      color: #3d1814;
    ">
      <button
        id="day6StandaloneClose"
        type="button"
        aria-label="Закрыть"
        style="
          position: sticky;
          float: right;
          top: 0;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1.5px solid #b8423b;
          background: #fffaf0;
          color: #9e2d27;
          font-size: 1.15rem;
          font-weight: 800;
          cursor: pointer;
        "
      >✕</button>

      <div style="font-size:0.8rem;font-weight:700;color:#9e2d27;text-align:center;">
        Окошко №${item.num} · ${item.unlockDay} декабря
      </div>
      <h2 style="margin:4px 0 14px;font-size:1.35rem;text-align:center;color:#3d1814;">
        Кроссворд
      </h2>

      <div style="
        display: grid;
        grid-template-columns: minmax(220px, 1fr) minmax(260px, 1.35fr);
        gap: 18px;
        align-items: start;
      ">
        <div style="padding: 6px; border-radius: 10px; background: rgba(184, 66, 59, 0.06);">
          ${gridRowsHtml}
        </div>

        <div style="
          padding: 10px 12px;
          border-radius: 10px;
          background: rgba(184, 66, 59, 0.08);
        ">
          ${cluesHtml}
          <p style="margin:8px 0 0;font-size:0.78rem;line-height:1.3;color:#5b2822;">
            <b></b>
          </p>
        </div>
      </div>

      <button
        id="day6StandaloneCheck"
        type="button"
        style="
          display: block;
          width: 100%;
          margin-top: 14px;
          padding: 10px 16px;
          border-radius: 9px;
          border: 1.5px solid #b8423b;
          background: #b8423b;
          color: #fffaf0;
          font-weight: 700;
          font-size: 0.94rem;
          cursor: pointer;
        "
      >Проверить</button>

      <p id="day6StandaloneStatus" style="
        min-height: 20px;
        margin-top: 8px;
        text-align: center;
        font-size: 0.86rem;
        font-weight: 700;
        color: #9e2d27;
      "></p>
    </div>
  `;

  document.body.appendChild(backdrop);

  const closeStandalone = () => backdrop.remove();

  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeStandalone();
  });
  document.getElementById("day6StandaloneClose").addEventListener("click", closeStandalone);

  const inputs = [...backdrop.querySelectorAll(".cw-standalone-cell")];
  inputs.forEach((inp, idx) => {
    inp.addEventListener("input", () => {
      inp.value = inp.value.replace(/[^а-яА-ЯёЁ]/g, "").toUpperCase().replace(/Ё/g, "Е").slice(-1);
      if (inp.value && idx + 1 < inputs.length) {
        inputs[idx + 1].focus();
      }
    });
  });

  document.getElementById("day6StandaloneCheck").addEventListener("click", () => {
    let allOk = true;
    for (const [key, info] of cellMap.entries()) {
      const [r, c] = key.split(",");
      const el = backdrop.querySelector(`.cw-standalone-cell[data-r="${r}"][data-c="${c}"]`);
      const val = (el?.value || "").trim().toUpperCase().replace(/Ё/g, "Е");
      if (val !== info.letter) {
        allOk = false;
        break;
      }
    }

    if (allOk) {
      closeStandalone();
      showEnvelopeAfterCrossword(item);
    } else {
      const statusEl = document.getElementById("day6StandaloneStatus");
      statusEl.textContent = "Где-то буква не та — проверь ответы и пересечения.";
    }
  });
}

function renderDayBody(item) {
  modalDate.textContent = `Окошко №${item.num} · ${item.unlockDay} декабря`;
  modalLink.hidden = true;
  modalLink.href = "#";

  if (item.isDay2Quiz) {
    renderDay2Quiz();
  } else if (item.isDay3Challenge) {
    renderDay3Challenge();
  } else if (item.isDay4Hangman) {
    renderDay4Hangman();
  } else if (item.isDay5Capsule) {
    renderDay5Capsule();
  } else if (item.isDay7Nothing) {
    renderDay7Nothing();
  } else if (item.isDay8Match) {
    renderDay8Match();
  } else if (item.isDay9Safe) {
    renderDay9Safe();
  } else if (item.isDay10Predictions) {
    renderDay10Predictions();
  } else if (item.isDay11LoveReset) {
    renderDay11LoveReset();
  } else if (item.isDay12SmartMeter) {
    renderDay12SmartMeter();
  } else if (item.isDay13Contract) {
    renderDay13Contract();
  } else if (item.isDay14Captcha) {
    renderDay14Captcha();
  } else if (item.isDay15MagicBall) {
    renderDay15MagicBall();
  } else if (item.isDay16CatchHearts) {
    renderDay16CatchHearts();
  } else if (item.isDay17TruthOrLie) {
    renderDay17TruthOrLie();
  } else if (item.isDay18Puzzle) {
    renderDay18Puzzle();
  } else if (item.isDay19BoredButton) {
    renderDay19BoredButton();
  } else if (item.isDay20Snake) {
    renderDay20Snake();
  } else {
    modalTitle.textContent = item.title;
    modalText.textContent = item.text;
    modalMedia.innerHTML = item.image ? `<img src="${item.image}" alt="${item.title}" />` : "";

    if (item.linkText && item.linkUrl) {
      modalLink.textContent = item.linkText;
      modalLink.href = item.linkUrl;
      modalLink.hidden = false;
    }
  }
}

function openModal(item) {
  if (item.isDay6Crossword) {
    openStandaloneCrosswordWindow(item);
    return;
  }

  clearAnimTimers();

  modalDate.textContent = `Окошко №${item.num} · ${item.unlockDay} декабря`;
  modalTitle.textContent = "";
  modalMedia.innerHTML = "";
  modalText.textContent = "";
  modalLink.hidden = true;
  modalLink.href = "#";

  if (envelopeContentEl) envelopeContentEl.style.opacity = "0";
  if (envelopeBgImg) envelopeBgImg.src = ENVELOPE_SEALED;

  modalBackdrop.classList.add("is-open");
  modalBackdrop.setAttribute("aria-hidden", "false");

  animTimers.push(
    setTimeout(() => {
      if (envelopeBgImg) envelopeBgImg.src = ENVELOPE_OPENING;
    }, 450)
  );

  animTimers.push(
    setTimeout(() => {
      if (envelopeBgImg) envelopeBgImg.src = ENVELOPE_OPEN;
    }, 950)
  );

  animTimers.push(
    setTimeout(() => {
      renderDayBody(item);
      if (envelopeContentEl) envelopeContentEl.style.opacity = "1";
    }, 1300)
  );
}

function closeModal() {
  clearAnimTimers();
  if (envelopeContentEl) envelopeContentEl.style.opacity = "1";
  if (envelopeBgImg) envelopeBgImg.src = ENVELOPE_OPEN;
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

function findPasswordContainer() {
  const all = [...document.querySelectorAll("div, section, form, main")];
  for (const el of all) {
    if (el.id === "loginSecretScratchWrap") continue;
    const t = el.textContent || "";
    if (t.includes("бебебе") && t.includes("Войти") && el.querySelector("input")) {
      return el;
    }
  }
  return null;
}

function renderLoginScreenScratch() {
  if (!document.body) return;

  let wrap = document.getElementById("loginSecretScratchWrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.id = "loginSecretScratchWrap";
    wrap.style.position = "relative";
    wrap.style.zIndex = "999";
    wrap.style.width = "340px";
    wrap.style.maxWidth = "90vw";
    wrap.style.margin = "18px auto 0";
    wrap.style.overflow = "hidden";

    wrap.innerHTML = `
      <div style="
        padding: 6px 10px;
        font-family: Georgia, 'Times New Roman', serif;
        font-size: 0.86rem;
        line-height: 1.35;
        color: #fff3d6;
        text-align: center;
        user-select: none;
      ">${SECRET_SCRATCH_NOTE}</div>
      <canvas
        id="loginSecretScratchCanvas"
        style="
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          cursor: pointer;
          touch-action: none;
        "
      ></canvas>
    `;
  }

  const passBox = findPasswordContainer();
  if (passBox) {
    if (wrap.parentElement !== passBox) passBox.appendChild(wrap);
  } else {
    wrap.style.position = "fixed";
    wrap.style.left = "50%";
    wrap.style.bottom = "28px";
    wrap.style.transform = "translateX(-50%)";
    wrap.style.margin = "0";
    if (wrap.parentElement !== document.body) document.body.appendChild(wrap);
  }

  requestAnimationFrame(() => {
    const canvas = document.getElementById("loginSecretScratchCanvas");
    if (wrap && canvas) initSheetScratchCanvas(wrap, canvas, "#240606");
  });
}

const _origRenderGrid = renderGrid;
renderGrid = function () {
  _origRenderGrid();
  renderVirgoHoroscope();
};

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
    const lightbox = document.getElementById("day8PhotoLightbox");
    if (lightbox) {
      lightbox.remove();
      return;
    }
    const standalone = document.getElementById("day6StandaloneBackdrop");
    if (standalone) {
      standalone.remove();
      return;
    }
    closeModal();
    closeWarning();
  }
});

renderGrid();
renderLoginScreenScratch();
window.addEventListener("load", renderLoginScreenScratch);
setInterval(updateSingleTimer, 1000);
