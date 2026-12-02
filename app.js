const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const AGE_KEY = "smokehaus313-21";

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

// The shop runs on Detroit time, whatever the visitor's clock says.
function easternNow() {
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

function readSchedule() {
  const schedule = {};
  document.querySelectorAll(".hours [data-day]").forEach((row) => {
    schedule[row.dataset.day] = {
      row,
      open: toMinutes(row.dataset.open),
      close: toMinutes(row.dataset.close)
    };
  });
  return schedule;
}

function statusText(schedule, now) {
  const today = schedule[now.day];
  if (today && now.minutes >= today.open && now.minutes < today.close) {
    return { open: true, text: `Open now, until ${formatTime(today.close)}` };
  }
  if (today && now.minutes < today.open) {
    return { open: false, text: `Closed right now. Opens today at ${formatTime(today.open)}` };
  }
  const start = DAYS.indexOf(now.day);
  for (let offset = 1; offset <= 7; offset += 1) {
    const day = DAYS[(start + offset) % 7];
    if (schedule[day]) {
      const when = offset === 1 ? "tomorrow" : day;
      return { open: false, text: `Closed right now. Opens ${when} at ${formatTime(schedule[day].open)}` };
    }
  }
  return { open: false, text: "Check Instagram for hours" };
}

function renderHours() {
  const schedule = readSchedule();
  const now = easternNow();
  const status = statusText(schedule, now);

  Object.entries(schedule).forEach(([day, entry]) => {
    entry.row.classList.toggle("is-today", day === now.day);
  });
  document.querySelectorAll("[data-status]").forEach((target) => {
    target.textContent = status.text;
    target.classList.toggle("is-open", status.open);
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

function loadShopifyCatalog() {
  const catalog = document.querySelector("[data-shopify-catalog]");
  if (!catalog || catalog.dataset.shopifyEnabled !== "true") return;

  const mount = catalog.querySelector("[data-shopify-mount]");
  const template = catalog.querySelector("[data-shopify-template]");
  const error = catalog.querySelector("[data-shopify-error]");
  if (!mount || !template) return;

  catalog.hidden = false;
  document.querySelectorAll("[data-shop-link]").forEach((link) => (link.hidden = false));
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
renderHours();
setInterval(renderHours, 60 * 1000);
loadShopifyCatalog();
