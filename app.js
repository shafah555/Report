const calendar = document.getElementById("calendar");
const monthYear = document.getElementById("monthYear");
const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");

const entryModal = document.getElementById("entryModal");
const closeModal = document.getElementById("closeModal");
const modalDate = document.getElementById("modalDate");
const entryForm = document.getElementById("entryForm");

const startDateInput = document.getElementById("startDate");
const endDateInput = document.getElementById("endDate");
const showSummaryBtn = document.getElementById("showSummary");
const summaryResult = document.getElementById("summaryResult");

let currentDate = new Date();
let selectedDate = null;

// Load from localStorage
function getData() {
  return JSON.parse(localStorage.getItem("planData") || "{}");
}
function saveData(data) {
  localStorage.setItem("planData", JSON.stringify(data));
}

function renderCalendar() {
  calendar.innerHTML = "";
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  monthYear.textContent = currentDate.toLocaleString("bn-BD", {
    month: "long",
    year: "numeric",
  });

  const data = getData();

  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement("div");
    calendar.appendChild(empty);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const cell = document.createElement("div");
    cell.classList.add("day");
    cell.textContent = day;

    const key = `${year}-${month + 1}-${day}`;
    if (data[key]) cell.classList.add("filled");

    cell.addEventListener("click", () => openModal(key));
    calendar.appendChild(cell);
  }
}

function openModal(key) {
  selectedDate = key;
  modalDate.textContent = "তারিখ: " + key;

  const data = getData();
  const entry = data[key] || {};

  entryForm.quran.value = entry.quran || "";
  entryForm.hadith.value = entry.hadith || "";
  entryForm.literature.value = entry.literature || "";
  entryForm.namaz.value = entry.namaz || "";
  entryForm.fajr.value = entry.fajr || "";
  entryForm.friend.value = entry.friend || "";
  entryForm.student.value = entry.student || "";
  entryForm.self.value = entry.self || "";

  entryModal.style.display = "block";
}

closeModal.onclick = () => {
  entryModal.style.display = "none";
};

entryForm.onsubmit = (e) => {
  e.preventDefault();
  const data = getData();

  data[selectedDate] = {
    quran: entryForm.quran.value,
    hadith: entryForm.hadith.value,
    literature: entryForm.literature.value,
    namaz: entryForm.namaz.value,
    fajr: entryForm.fajr.value,
    friend: entryForm.friend.value,
    student: entryForm.student.value,
    self: entryForm.self.value,
  };

  saveData(data);
  entryModal.style.display = "none";
  renderCalendar();
};

prevMonth.onclick = () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
};
nextMonth.onclick = () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
};

// Summary report
showSummaryBtn.onclick = () => {
  const start = new Date(startDateInput.value);
  const end = new Date(endDateInput.value);

  if (!start || !end || isNaN(start) || isNaN(end)) {
    alert("সঠিক শুরুর এবং শেষ তারিখ দিন");
    return;
  }
  if (start > end) {
    alert("শুরুর তারিখ শেষের তারিখের আগে হতে হবে");
    return;
  }

  const data = getData();
  let resultHTML = "<table><tr><th>তারিখ</th><th>কোরআন</th><th>হাদিস</th><th>ইসলামী সাহিত্য</th><th>নামাজ</th><th>Your Academic Study</th><th>বান্ধবীর সাথে আলাপ</th><th>সংগঠনের কাজ</th><th>নিজের আত্মসমালোচনা o মূল্যায়ন</th></tr>";

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const key = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    if (data[key]) {
      const e = data[key];
      resultHTML += `<tr>
        <td>${key}</td>
        <td>${e.quran || ""}</td>
        <td>${e.hadith || ""}</td>
        <td>${e.literature || ""}</td>
        <td>${e.namaz || ""}</td>
        <td>${e.fajr || ""}</td>
        <td>${e.friend || ""}</td>
        <td>${e.student || ""}</td>
        <td>${e.self || ""}</td>
      </tr>`;
    }
  }
  resultHTML += "</table>";

  summaryResult.innerHTML = resultHTML;
};

renderCalendar();
