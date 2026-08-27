fetch("data/itinerary.json")
  .then(res => res.json())
  .then(data => {
    window.tripData = data;
    buildSidebar(data);
    loadDay(data.days[0]);
  })
  .catch(err => {
    document.getElementById("itinerary").innerHTML =
      "<p>Could not load the itinerary data. Serve this folder over a local web server or GitHub Pages.</p>";
    console.error(err);
  });

function buildSidebar(data){
  const nav = document.getElementById("navigation");
  let currentCity = "";
  let html = "";

  data.days.forEach(day => {
    if(day.city !== currentCity){
      currentCity = day.city;
      html += `<div class="city-label">${day.city.toUpperCase()}</div>`;
    }

    html += `
      <div class="nav-item" data-day="${day.id}" onclick="loadDayById(${day.id})">
        <strong>DAY ${day.id}</strong><br>
        ${day.title}
      </div>`;
  });

  nav.innerHTML = html;
}

function loadDayById(id){
  const day = window.tripData.days.find(d => d.id === id);
  loadDay(day);
}

function loadDay(day){
  document.querySelectorAll(".nav-item").forEach(el => {
    el.classList.toggle("active", Number(el.dataset.day) === day.id);
  });

  let html = `
    <h1 class="day-title">${day.title}</h1>
    <div class="day-date">Day ${day.id} &middot; ${day.date}</div>`;

  day.stops.forEach(stop => {
    html += `
      <div class="stop-card">
        <div class="stop-time">${stop.time}</div>
        <div class="stop-name">${stop.name}</div>
        <div class="stop-text">${stop.description}</div>
      </div>`;
  });

  document.getElementById("itinerary").innerHTML = html;
  window.scrollTo(0, 0);
}
