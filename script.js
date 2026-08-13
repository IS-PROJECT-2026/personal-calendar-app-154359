// conflict2 branch b tweak
const monthLabel = document.getElementById("month-label");
const calendarGrid = document.getElementById("calendar-grid");
const selectedDateLabel = document.getElementById("selected-date-label");
const eventForm = document.getElementById("event-form");
const eventTitleInput = document.getElementById("event-title");
const eventList = document.getElementById("event-list");

const prevMonthButton = document.getElementById("prev-month");
const nextMonthButton = document.getElementById("next-month");
const todayButton = document.getElementById("today");

const eventsByDate = JSON.parse(localStorage.getItem("calendar-events") || "{}");
const today = new Date();
let viewDate = new Date(today.getFullYear(), today.getMonth(), 1);
let selectedDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());

function toKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function persistEvents() {
  localStorage.setItem("calendar-events", JSON.stringify(eventsByDate));
}

function sameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatHuman(date) {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getMonthGridStart(year, month) {
  const firstOfMonth = new Date(year, month, 1);
  const shift = firstOfMonth.getDay();
  return new Date(year, month, 1 - shift);
}

function renderCalendar() {
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  monthLabel.textContent = viewDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  calendarGrid.innerHTML = "";
  const gridStart = getMonthGridStart(year, month);

  for (let i = 0; i < 42; i += 1) {
    const cellDate = new Date(gridStart);
    cellDate.setDate(gridStart.getDate() + i);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "day-cell";

    if (cellDate.getMonth() === month) {
      button.classList.add("current-month");
    }

    if (sameDay(cellDate, today)) {
      button.classList.add("today");
    }

    if (sameDay(cellDate, selectedDate)) {
      button.classList.add("selected");
    }

    const key = toKey(cellDate);
    const eventCount = (eventsByDate[key] || []).length;

    button.innerHTML = `<span class="day-number">${cellDate.getDate()}</span>`;
    if (eventCount > 0) {
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = `${eventCount} event${eventCount > 1 ? "s" : ""}`;
      button.appendChild(document.createElement("br"));
      button.appendChild(badge);
    }

    button.addEventListener("click", () => {
      selectedDate = new Date(cellDate);
      renderCalendar();
      renderEvents();
    });

    calendarGrid.appendChild(button);
  }
}

function renderEvents() {
  selectedDateLabel.textContent = formatHuman(selectedDate);
  eventList.innerHTML = "";

  const key = toKey(selectedDate);
  const events = eventsByDate[key] || [];

  if (events.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "No events for this date yet.";
    eventList.appendChild(empty);
    return;
  }

  events.forEach((eventName, index) => {
    const item = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = eventName;

    const del = document.createElement("button");
    del.type = "button";
    del.className = "delete-event";
    del.textContent = "Delete";
    del.addEventListener("click", () => {
      events.splice(index, 1);
      if (events.length === 0) {
        delete eventsByDate[key];
      }
      persistEvents();
      renderCalendar();
      renderEvents();
    });

    item.appendChild(label);
    item.appendChild(del);
    eventList.appendChild(item);
  });
}

eventForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = eventTitleInput.value.trim();
  if (!title) {
    return;
  }

  const key = toKey(selectedDate);
  if (!eventsByDate[key]) {
    eventsByDate[key] = [];
  }
  eventsByDate[key].push(title);
  persistEvents();

  eventTitleInput.value = "";
  renderCalendar();
  renderEvents();
});

prevMonthButton.addEventListener("click", () => {
  viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1);
  renderCalendar();
});

nextMonthButton.addEventListener("click", () => {
  viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1);
  renderCalendar();
});

todayButton.addEventListener("click", () => {
  viewDate = new Date(today.getFullYear(), today.getMonth(), 1);
  selectedDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  renderCalendar();
  renderEvents();
});

renderCalendar();
renderEvents();

