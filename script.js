// Wedding invitation interactions. Edit the WhatsApp number below before sharing.
const CONFIG = {
  // Use country code + number, digits only. Example: 919876543210
  hostWhatsApp: "",
  engagement: { title: "Engagement of Pragathi & Vijay Kumar", date: "2026-12-19" },
  wedding: { title: "Wedding of Pragathi & Vijay Kumar", date: "2026-12-20" }
};

const languageToggle = document.getElementById("languageToggle");
let currentLanguage = "en";

languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "kn" : "en";
  document.documentElement.lang = currentLanguage === "kn" ? "kn" : "en";
  document.querySelectorAll("[data-en][data-kn]").forEach((element) => {
    element.textContent = element.dataset[currentLanguage];
  });
  languageToggle.textContent = currentLanguage === "en" ? "ಕನ್ನಡ" : "English";
});

function updateCountdown() {
  // Time is intentionally not assumed: countdown targets midnight at the start of the wedding date.
  const target = new Date("2026-12-20T00:00:00+05:30").getTime();
  const distance = target - Date.now();
  if (distance <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => document.getElementById(id).textContent = "0");
    return;
  }
  const values = {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance % 86400000) / 3600000),
    minutes: Math.floor((distance % 3600000) / 60000),
    seconds: Math.floor((distance % 60000) / 1000)
  };
  Object.entries(values).forEach(([id, value]) => {
    document.getElementById(id).textContent = String(value).padStart(2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

function downloadCalendarEvent(kind) {
  const event = CONFIG[kind];
  const start = event.date.replaceAll("-", "");
  const nextDay = new Date(`${event.date}T00:00:00+05:30`);
  nextDay.setDate(nextDay.getDate() + 1);
  const end = `${nextDay.getFullYear()}${String(nextDay.getMonth()+1).padStart(2,"0")}${String(nextDay.getDate()).padStart(2,"0")}`;
  const description = "Venue: Shankar Reddy Kalyana Mantapa, Lingasugur, Raichur, Karnataka, India. Ceremony time to be confirmed by the family.";
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Pragathi and Vijay Kumar//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN", "BEGIN:VEVENT", `DTSTART;VALUE=DATE:${start}`, `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${event.title}`, `LOCATION:Shankar Reddy Kalyana Mantapa\\, Lingasugur\\, Raichur\\, Karnataka\\, India`,
    `DESCRIPTION:${description}`, "END:VEVENT", "END:VCALENDAR"
  ].join("\r\n");
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${kind}-pragathi-vijay.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
document.querySelectorAll(".calendar-button").forEach(button => {
  button.addEventListener("click", () => downloadCalendarEvent(button.dataset.event));
});

document.getElementById("rsvpForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const guest = form.get("guest");
  const count = form.get("count");
  const attendance = form.get("attendance");
  const message = `Wedding RSVP – Pragathi & Vijay Kumar%0AName: ${encodeURIComponent(guest)}%0AGuests: ${encodeURIComponent(count)}%0AAttendance: ${encodeURIComponent(attendance)}`;
  if (!CONFIG.hostWhatsApp) {
    alert("The hosts' WhatsApp number has not been added yet. Please contact the family directly to RSVP.");
    return;
  }
  window.open(`https://wa.me/${CONFIG.hostWhatsApp}?text=${message}`, "_blank", "noopener");
});
