const container = document.getElementById("schedule-container");
const daySelect = document.getElementById("day-select");
const termSelect = document.getElementById("term-select");

let schedule = [];

fetch("./json/mehmet.json")
  .then(function(response) {
    return response.json();
  })
  .then(function(data) {
    schedule = data;
    showSchedule();
  });

daySelect.addEventListener("change", showSchedule);
termSelect.addEventListener("change", showSchedule);

function showSchedule() {
  container.innerHTML = "";

  const selectedDay = daySelect.value;
  const selectedTerm = termSelect.value;

  for (let i = 0; i < schedule.length; i++) {
    const cls = schedule[i];

    if (
      (selectedDay === "All" || cls.days.includes(selectedDay)) &&
      (selectedTerm === "All" || cls.term.split(",").includes(selectedTerm))
    ) {
      const div = document.createElement("div");
      div.className = "card";

      div.innerHTML = `
        <h3>${cls.className}</h3>
        <p><b>Block:</b> ${cls.block}</p>
        <p><b>Teacher:</b> ${cls.teacher}</p>
        <p><b>Room:</b> ${cls.room}</p>
        <p><b>Days:</b> ${cls.days.join(", ")}</p>
        <p><b>Term:</b> ${cls.term}</p>
      `;

      container.appendChild(div);
    }
  }
}
