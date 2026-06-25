const finePointer = window.matchMedia("(pointer: fine)").matches;

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index * 45, 240)}ms`;
});

const observer = new IntersectionObserver(
  (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")),
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".cat-card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.breed !== filter);
    });
  });
});

const catProfiles = {
  orange: { name: "橘子", meta: "一岁 · 橘猫 · 好奇宝宝", story: "最先检查客人的包，也最不会错过开饭铃。", className: "employee-orange" },
  nuomi: { name: "糯米", meta: "三岁 · 布偶 · 午睡专员", story: "慢热但很温柔，熟悉以后会主动把脑袋送到手边。", className: "employee-nuomi" },
  pudding: { name: "布丁", meta: "两岁 · 缅因 · 巡店店长", story: "看起来像狮子，其实最喜欢在窗边等客人。", className: "employee-pudding" },
  blueberry: { name: "蓝莓", meta: "两岁 · 英短 · 玩具管理员", story: "表情一本正经，看到毛线球却会立刻破功。", className: "employee-blueberry" }
};
const catModal = document.querySelector("#cat-modal");
const modalPhoto = document.querySelector("#modal-main-photo");
const modalImage = document.querySelector("#modal-cat-image");
const modalName = document.querySelector("#modal-cat-name");
const modalMeta = document.querySelector("#modal-cat-meta");
const modalStory = document.querySelector("#modal-cat-story");
let currentCatClass = "";

const setModalMoment = (moment) => {
  modalPhoto.className = `modal-main-photo employee-sprite ${currentCatClass}${moment === "life" ? " life" : ""}`;
  document.querySelectorAll(".modal-thumb").forEach((thumb) => {
    thumb.className = `modal-thumb employee-sprite ${currentCatClass}${thumb.dataset.moment === "life" ? " life" : ""}`;
    thumb.classList.toggle("active", thumb.dataset.moment === moment);
  });
  modalImage.alt = `${modalName.textContent}${moment === "life" ? "的生活照片" : "的正面照片"}`;
};

document.querySelectorAll(".cat-detail-button").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    const profile = catProfiles[button.closest(".cat-card").dataset.cat];
    currentCatClass = profile.className;
    modalName.textContent = profile.name;
    modalMeta.textContent = profile.meta;
    modalStory.textContent = `“${profile.story}”`;
    setModalMoment("portrait");
    catModal.hidden = false;
    document.body.classList.add("modal-open");
    document.querySelector(".modal-close").focus();
  });
});
document.querySelectorAll(".modal-thumb").forEach((thumb) => {
  thumb.addEventListener("click", () => setModalMoment(thumb.dataset.moment));
});
document.querySelectorAll("[data-close-modal]").forEach((item) => {
  item.addEventListener("click", () => {
    catModal.hidden = true;
    document.body.classList.remove("modal-open");
  });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !catModal.hidden) {
    catModal.hidden = true;
    document.body.classList.remove("modal-open");
  }
});

const voteButton = document.querySelector(".vote-button");
const rankScore = document.querySelector(".rank-score");
const voteIcon = voteButton.querySelector("span");
const voteCount = voteButton.querySelector("strong");
const voteText = document.createTextNode("");
voteButton.replaceChildren(voteIcon, voteText, voteCount);

const renderVote = (voted) => {
  voteButton.classList.toggle("voted", voted);
  voteIcon.textContent = voted ? "♥" : "♡";
  voteText.textContent = voted ? " 已为布丁加人气 " : " 为布丁加人气 ";
  voteCount.textContent = voted ? "329" : "328";
  rankScore.textContent = voted ? "329 ♡" : "328 ♡";
};
const savedVote = localStorage.getItem("taomiaomiao-voted-pudding") === "true";
renderVote(savedVote);
voteButton.addEventListener("click", () => {
  if (voteButton.classList.contains("voted")) return;
  renderVote(true);
  localStorage.setItem("taomiaomiao-voted-pudding", "true");
});

const catQuiz = document.querySelector("#cat-quiz");
const quizResult = document.querySelector(".quiz-result");
catQuiz.addEventListener("submit", (event) => {
  event.preventDefault();
  const answers = new FormData(catQuiz);
  const personality = answers.get("personality");
  const purpose = answers.get("purpose");
  const match = personality === "安静温柔" ? "糯米" : personality === "活泼亲人" ? "橘子" : "布丁";
  const time = purpose === "拍照打卡" ? "上午 09:00—12:00" : purpose === "和服体验" ? "下午 14:00—18:00" : "晚间 19:00—21:00";
  quizResult.textContent = `你的猫咪搭子是 ${match}！推荐在 ${time} 到店，体验“${purpose}”。`;
  quizResult.classList.add("visible");
  localStorage.setItem("taomiaomiao-quiz-result", JSON.stringify({ personality, purpose, match, time }));
});

const dateInput = document.querySelector('input[type="date"]');
const localToday = new Date();
localToday.setMinutes(localToday.getMinutes() - localToday.getTimezoneOffset());
dateInput.min = localToday.toISOString().split("T")[0];
document.querySelector("#star-date").textContent = `今日宠物明星 · ${String(localToday.getMonth() + 1).padStart(2, "0")}月${String(localToday.getDate()).padStart(2, "0")}日`;

const bookingForm = document.querySelector("#booking-form");
const formStatus = document.querySelector(".form-status");
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.classList.remove("error");
  if (!bookingForm.checkValidity()) {
    formStatus.textContent = "请完整填写必填信息，并确认预约须知。";
    formStatus.classList.add("error");
    bookingForm.reportValidity();
    return;
  }
  const formData = new FormData(bookingForm);
  const guestName = String(formData.get("name")).trim().slice(0, 30);
  formStatus.textContent = `收到啦，${guestName}！这是预约演示，请联系许先生完成最终确认。`;
  bookingForm.querySelector(".submit-button").textContent = "预约信息已记录 ✓";
});

if (finePointer) {
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;
  let lastPaw = 0;

  window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    dot.style.transform = `translate(${mouseX - 3}px, ${mouseY - 3}px)`;
    const now = Date.now();
    if (now - lastPaw > 160 && Math.random() > 0.5) {
      const paw = document.createElement("span");
      paw.className = "paw-print";
      paw.textContent = "•ᴗ•";
      paw.style.left = `${mouseX}px`;
      paw.style.top = `${mouseY + 18}px`;
      paw.style.setProperty("--r", `${Math.random() * 28 - 14}deg`);
      document.body.appendChild(paw);
      setTimeout(() => paw.remove(), 1000);
      lastPaw = now;
    }
  });

  const animateCursor = () => {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.transform = `translate(${ringX - 15}px, ${ringY - 15}px)`;
    requestAnimationFrame(animateCursor);
  };
  animateCursor();

  document.querySelectorAll("a, button, .cat-card").forEach((item) => {
    item.addEventListener("mouseenter", () => ring.classList.add("hovering"));
    item.addEventListener("mouseleave", () => ring.classList.remove("hovering"));
  });

  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 7}deg) translateY(-3px)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  });

  document.querySelectorAll(".magnetic").forEach((item) => {
    item.addEventListener("mousemove", (event) => {
      const rect = item.getBoundingClientRect();
      item.style.transform = `translate(${(event.clientX - rect.left - rect.width / 2) * 0.12}px, ${(event.clientY - rect.top - rect.height / 2) * 0.12}px)`;
    });
    item.addEventListener("mouseleave", () => { item.style.transform = ""; });
  });
}
