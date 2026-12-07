// Optional contact link. Leave the other values as written.
const SITE_CONFIG = {
  recipientName: "Aashi",
  senderName: "Harsh",
  cityName: "Hyderabad",
  meetingText: "this Saturday",
  contactLink: ""
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const invitation = document.querySelector("#invitation");
const answerPanel = document.querySelector("#answer-panel");
const yesButton = document.querySelector("#yes-button");
const declineButton = document.querySelector("#decline-button");
const excuses = Array.from(document.querySelectorAll(".excuse"));
const vivaNote = document.querySelector("#viva-note");
const celebration = document.querySelector("#celebration-layer");
const confetti = document.querySelector("#confetti");
const success = document.querySelector("#success");
const decline = document.querySelector("#decline");
const status = document.querySelector("#response-status");
const photoSlot = document.querySelector("#photo-slot");
const photoTemplate = document.querySelector("#photo-template");
const contactButton = document.querySelector("#contact-button");
const answerButtons = [yesButton, ...excuses, declineButton];
const openedExcuses = new Set();

let expressionTimer;

function moveTo(section, heading) {
  heading.focus({ preventScroll: true });
  section.scrollIntoView({
    behavior: reducedMotion.matches ? "auto" : "smooth",
    block: "start"
  });
}

document.querySelectorAll(".scene-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;

    const section = document.getElementById(link.hash.slice(1));
    if (!section) return;

    event.preventDefault();
    const heading = Array.from(section.querySelectorAll("h2"))
      .find((item) => !item.closest("[hidden]")) || section;
    moveTo(section, heading);
  });
});

function showExpression(expression, duration) {
  window.clearTimeout(expressionTimer);
  invitation.dataset.expression = expression;

  if (duration) {
    expressionTimer = window.setTimeout(() => {
      invitation.dataset.expression = document.activeElement === yesButton ? "happy" : "neutral";
    }, duration);
  }
}

function previewYes() {
  if (!invitation.dataset.answer) showExpression("happy");
}

function clearYesPreview() {
  if (!invitation.dataset.answer) showExpression("neutral");
}

yesButton.addEventListener("focus", previewYes);
yesButton.addEventListener("blur", clearYesPreview);
yesButton.addEventListener("pointerdown", () => {
  if (!invitation.dataset.answer) showExpression("happy", 900);
});
yesButton.addEventListener("pointercancel", clearYesPreview);

function flipExcuse(button, showingBack) {
  const front = button.querySelector(".excuse-front");
  const back = button.querySelector(".excuse-back");
  const visibleFace = showingBack ? back : front;
  const label = Array.from(visibleFace.childNodes, (part) => part.textContent)
    .join(" ").replace(/\s+/g, " ").trim();

  button.setAttribute("aria-pressed", String(showingBack));
  button.setAttribute("aria-label", label);
  front.setAttribute("aria-hidden", String(showingBack));
  back.setAttribute("aria-hidden", String(!showingBack));
  return label;
}

excuses.forEach((button) => {
  button.addEventListener("click", () => {
    if (invitation.dataset.answer) return;

    const showingBack = button.getAttribute("aria-pressed") !== "true";
    const label = flipExcuse(button, showingBack);
    if (showingBack) openedExcuses.add(button);
    showExpression("smirk", 1150);

    const revealNote = vivaNote.hidden && openedExcuses.size >= 3;
    if (revealNote) vivaNote.hidden = false;
    status.textContent = revealNote
      ? `${label} Madam ji ne poora viva le liya 😭 Final answer sheet abhi bhi open hai.`
      : label;
  });
});

function scatterConfetti() {
  const colors = ["#F4C542", "#FFF9EA", "#BFDDF1", "#F3B4BD", "#A8D5BA"];
  const pieces = document.createDocumentFragment();

  for (let index = 0; index < 28; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.setProperty("--piece-x", `${5 + Math.random() * 90}%`);
    piece.style.setProperty("--piece-color", colors[index % colors.length]);
    piece.style.setProperty("--piece-drift", `${Math.round(Math.random() * 150 - 75)}px`);
    piece.style.setProperty("--piece-spin", `${Math.round(Math.random() * 800 - 400)}deg`);
    piece.style.setProperty("--piece-delay", `${Math.round(Math.random() * 130)}ms`);
    piece.style.setProperty("--piece-time", `${Math.round(700 + Math.random() * 450)}ms`);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
    pieces.appendChild(piece);
  }

  confetti.appendChild(pieces);
  window.setTimeout(() => { confetti.textContent = ""; }, 1500);
}

function revealPhoto() {
  const photo = photoTemplate.content.querySelector("img").cloneNode(true);
  photoSlot.dataset.state = "loading";
  photoSlot.setAttribute("aria-busy", "true");

  photo.addEventListener("load", () => {
    photoSlot.dataset.state = "ready";
    photoSlot.removeAttribute("aria-busy");
  }, { once: true });

  photo.addEventListener("error", () => {
    photo.remove();
    photoSlot.dataset.state = "missing";
    photoSlot.removeAttribute("aria-busy");
  }, { once: true });

  photoSlot.appendChild(photo);
  photo.src = photo.dataset.src;
  photo.removeAttribute("data-src");
}

function showResult(section, heading) {
  answerPanel.hidden = true;
  celebration.hidden = true;
  section.hidden = false;
  moveTo(section, heading);
  status.textContent = heading.textContent.trim();
}

function chooseAnswer(answer) {
  if (invitation.dataset.answer) return;
  invitation.dataset.answer = answer;
  const accepted = answer === "yes";
  showExpression(accepted ? "happy" : "neutral");
  answerButtons.forEach((button) => { button.disabled = true; });

  if (accepted) {
    celebration.hidden = false;
    if (!reducedMotion.matches) scatterConfetti();
  }

  const finish = () => {
    if (accepted) {
      showResult(success, document.querySelector("#success-heading"));
      revealPhoto();
    } else {
      showResult(decline, document.querySelector("#decline-heading"));
    }
  };

  if (reducedMotion.matches) {
    finish();
  } else {
    window.setTimeout(finish, accepted ? 850 : 240);
  }
}

yesButton.addEventListener("click", () => chooseAnswer("yes"));
declineButton.addEventListener("click", () => chooseAnswer("no"));

document.querySelector("#back-button").addEventListener("click", () => {
  decline.hidden = true;
  delete invitation.dataset.answer;
  showExpression("neutral");
  answerButtons.forEach((button) => { button.disabled = false; });
  excuses.forEach((button) => flipExcuse(button, false));
  openedExcuses.clear();
  vivaNote.hidden = true;
  status.textContent = "";
  answerPanel.hidden = false;
  moveTo(document.querySelector("#welcome"), document.querySelector("#welcome-heading"));
});

function setContactLink(value) {
  if (!value.trim()) return;

  try {
    const url = new URL(value);
    const contactProtocols = ["https:", "http:", "mailto:", "sms:", "tel:", "whatsapp:", "instagram:"];
    if (!contactProtocols.includes(url.protocol)) return;

    contactButton.href = url.href;
    contactButton.hidden = false;
  } catch {
    // An incomplete link leaves the button hidden.
  }
}

setContactLink(SITE_CONFIG.contactLink);
