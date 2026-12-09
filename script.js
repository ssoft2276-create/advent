const CALENDAR_YEAR = 2026;
const UK_TIMEZONE = "Europe/London";
const STORAGE_KEY = `advent_squares_1_20_${CALENDAR_YEAR}_uk_warn_v1`;
const MOON_IMAGE = "images/moon.jpg";
const VIRGO_HOROSCOPE = "Звезды предупреждают: сегодня стоит быть аккуратным и не доверять какаколе и странным кнопкам.";
const WIDE_NUMS = new Set([2, 5, 8, 12, 15, 19]);

const ENVELOPE_SEALED = "images/Sealed.png";
const ENVELOPE_OPENING = "images/Opening.png";
const ENVELOPE_OPEN = "images/Open.png";
const SECRET_SCRATCH_NOTE = "Хуесос <3";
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

const DAYS = [
  { num: 1,  unlockDay: 6,  color: "sq-green", pat: "pat-dots",    sqImage: "", sqLabel: "", title: "Сегодня Миколайчик и к тебе пришел", text: "Ты себя хорошо вел в этом году, так что он тебе принес подарок. Но не радуйся, другие дни будут не такие щедрые. ", image: "", linkText: "", linkUrl: "" },
  { num: 2,  unlockDay: 7,  color: "sq-cream", pat: "pat-grid",    sqImage: "", sqLabel: "", title: "Если ответишь на все вопросы, получишь лям баксов)", text: "", image: "", linkText: "", linkUrl: "", isDay2Quiz: true },
  { num: 3,  unlockDay: 8,  color: "sq-green", pat: "pat-cross",   sqImage: "", sqLabel: "", title: "Окошко №3", text: "", image: "", linkText: "", linkUrl: "", isDay3Challenge: true },
  { num: 4,  unlockDay: 9,  color: "sq-rust",  pat: "pat-stripes", sqImage: "", sqLabel: "", title: "Окошко №4", text: "", image: "", linkText: "", linkUrl: "", isDay4Hangman: true },
  { num: 5,  unlockDay: 10, color: "sq-cream", pat: "pat-dots",    sqImage: "", sqLabel: "", title: "Пожелание на будущее", text: "", image: "", linkText: "", linkUrl: "", isDay5Capsule: true },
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
const envelopeBgImg = document.querySelector("#modalBackdrop .open-envelope-bg-img");
const envelopeContentEl = document.querySelector("#modalBackdrop .open-envelope-content");

const warnBackdrop = document.getElementById("warnBackdrop");
const warnClose = document.getElementById("warnClose");
const warnOk = document.getElementById("warnOk");
const warnTitle = document.getElementById("warnTitle");
const warnText = document.getElementById("warnText");

let animTimers = [];

function clearAnimTimers() {
  animTimers.forEach((id) => clearTimeout(id));
  animTimers = [];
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
    closeModal();
    closeWarning();
  }
});

renderGrid();
renderLoginScreenScratch();
window.addEventListener("load", renderLoginScreenScratch);
setInterval(updateSingleTimer, 1000);