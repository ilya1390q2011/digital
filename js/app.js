function updateClock() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  document.getElementById(
    "clock"
  ).textContent = `${hours}:${minutes}:${seconds}`;
  const day = now.getDate();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();

  document.getElementById(
    "date"
  ).textContent = `${day} DATE ${month} MON ${year} YEAR`;
  const temperature = 28;
  document.getElementById("temp").textContent = `TEMP ${temperature}°C`;
  document.getElementById("weekday").textContent = dayNames[dayIndex];
}
setInterval(updateClock, 1000);

updateClock();
