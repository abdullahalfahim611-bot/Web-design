function updateClock() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-GB", { hour12: false });
  const dateStr = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "short",
    day: "numeric"
  });

  document.getElementById("clock").textContent = timeStr;
  document.getElementById("dateText").textContent = dateStr;
}

updateClock();
setInterval(updateClock, 1000);
