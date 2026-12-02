// Weekly hours, Detroit time, 24h. This is the only place hours live: the Hours page
// table, the "Today" card and every open/closed line are built from it.
const HOURS = [
  { day: "Mon", name: "Monday", open: "12:00", close: "18:00" },
  { day: "Tue", name: "Tuesday", open: "10:00", close: "16:00" },
  { day: "Wed", name: "Wednesday", open: "12:00", close: "18:00" },
  { day: "Thu", name: "Thursday", open: "12:00", close: "18:00" },
  { day: "Fri", name: "Friday", open: "12:00", close: "19:00" },
  { day: "Sat", name: "Saturday", open: "11:00", close: "19:00" },
  { day: "Sun", name: "Sunday", open: "13:00", close: "18:00" }
];

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const AGE_KEY = "smokehaus313-21";
const MOTION_KEY = "smokehaus313-motion";

function toMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function formatTime(totalMinutes) {
  const hour24 = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const hour12 = hour24 % 12 || 12;
  const suffix = hour24 >= 12 ? "PM" : "AM";
  // Non-breaking space keeps "12 PM" on one line.
  return minutes ? `${hour12}:${String(minutes).padStart(2, "0")} ${suffix}` : `${hour12} ${suffix}`;
}

function formatRange(entry) {
  return `${formatTime(toMinutes(entry.open))} – ${formatTime(toMinutes(entry.close))}`;
}

// The shop runs on Detroit time, whatever the visitor's clock says.
function detroitNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Detroit",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23"
  }).formatToParts(new Date());
  const value = (type) => parts.find((part) => part.type === type).value;
  return { day: value("weekday"), minutes: Number(value("hour")) * 60 + Number(value("minute")) };
}

function hoursFor(day) {
  return HOURS.find((entry) => entry.day === day);
}

function getStatus(now) {
  const today = hoursFor(now.day);
  if (today) {
    const open = toMinutes(today.open);
    const close = toMinutes(today.close);
    if (now.minutes >= open && now.minutes < close) {
      return { open: true, text: `Open now, until ${formatTime(close)}` };
    }
    if (now.minutes < open) {
      return { open: false, text: `Closed right now. Opens today at ${formatTime(open)}` };
    }
  }
  const start = DAYS.indexOf(now.day);
  for (let offset = 1; offset <= 7; offset += 1) {
    const day = DAYS[(start + offset) % 7];
    const next = hoursFor(day);
    if (next) {
      const when = offset === 1 ? "tomorrow" : next.name;
      return { open: false, text: `Closed right now. Opens ${when} at ${formatTime(toMinutes(next.open))}` };
    }
  }
  return { open: false, text: "Check Instagram for hours" };
}

function buildHoursTable() {
  const body = document.querySelector("[data-hours-table]");
  if (!body) return;
  body.innerHTML = HOURS.map(
    (entry) => `<tr data-day="${entry.day}"><th scope="row">${entry.name}</th><td>${formatRange(entry)}</td></tr>`
  ).join("");
}

function renderHours() {
  const now = detroitNow();
  const status = getStatus(now);
  const today = hoursFor(now.day);

  document.querySelectorAll("[data-status]").forEach((el) => {
    el.textContent = status.text;
    el.classList.toggle("is-open", status.open);
  });
  document.querySelectorAll("[data-today-hours]").forEach((el) => {
    el.textContent = today ? `${today.name}: ${formatRange(today)}` : "Closed today";
  });
  document.querySelectorAll("[data-hours-table] tr").forEach((row) => {
    row.classList.toggle("is-today", row.dataset.day === now.day);
  });
  // The house windows and the neon sign light up only while the shop is open.
  document.querySelectorAll("[data-haus], [data-neon]").forEach((el) => {
    el.classList.toggle("is-open", status.open);
  });
  document.querySelectorAll("[data-neon-word]").forEach((el) => {
    el.textContent = status.open ? "OPEN" : "CLOSED";
  });
}

function setupAgeCheck() {
  const gate = document.querySelector("[data-age-check]");
  const yes = document.querySelector("[data-age-yes]");
  if (!gate || !yes) return;

  let confirmed = false;
  // Escape must not skip the age check. Chrome closes the dialog on a second Escape
  // even when cancel is prevented, so reopen it on close until someone says yes.
  gate.addEventListener("cancel", (event) => event.preventDefault());
  gate.addEventListener("close", () => {
    if (!confirmed) gate.showModal();
  });
  yes.addEventListener("click", () => {
    confirmed = true;
    try {
      localStorage.setItem(AGE_KEY, "yes");
    } catch (error) {}
    gate.close();
  });
}

// Smoke loops forever, so visitors get a pause button (remembered across pages).
function setupMotionToggle() {
  const root = document.documentElement;
  const buttons = document.querySelectorAll("[data-motion-toggle]");
  let paused = false;
  try {
    paused = localStorage.getItem(MOTION_KEY) === "paused";
  } catch (error) {}

  const apply = () => {
    root.classList.toggle("motion-paused", paused);
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(paused));
      button.textContent = paused ? "Play the smoke" : "Pause the smoke";
    });
  };

  buttons.forEach((button) =>
    button.addEventListener("click", () => {
      paused = !paused;
      try {
        localStorage.setItem(MOTION_KEY, paused ? "paused" : "playing");
      } catch (error) {}
      apply();
    })
  );
  apply();
}

function setupReveals() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-in"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((item) => observer.observe(item));
}

function loadShopifyCatalog() {
  const catalog = document.querySelector("[data-shopify-catalog]");
  if (!catalog || catalog.dataset.shopifyEnabled !== "true") return;

  const mount = catalog.querySelector("[data-shopify-mount]");
  const template = catalog.querySelector("[data-shopify-template]");
  const error = catalog.querySelector("[data-shopify-error]");
  if (!mount || !template) return;

  catalog.hidden = false;
  mount.append(template.content.cloneNode(true));

  const script = document.createElement("script");
  script.type = "module";
  script.src = "https://cdn.shopify.com/storefront/web-components.js";
  script.onerror = () => {
    mount.hidden = true;
    if (error) error.hidden = false;
  };
  document.head.append(script);
}

setupAgeCheck();
setupMotionToggle();
buildHoursTable();
renderHours();
setInterval(renderHours, 60 * 1000);
setupReveals();
loadShopifyCatalog();
