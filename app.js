// Шаг 2. Валидация логина и пароля
function validateLogin(login, password) {
  if (login === "" || password === "") {
    return "Заполните оба поля";
  }

  if (login === "Mukhortova" && password === "124578") {
    return "Добро пожаловать!";
  }

  return "Неверный логин или пароль";
}

console.log(validateLogin("", ""));
console.log(validateLogin("Mukhortova", "wrong"));
console.log(validateLogin("Mukhortova", "124578"));

// Шаг 3. Массив оценок
const grades = [
  { subject: "Проектирование интерфейсов", semester: 3, grade: 4 },
  { subject: "Базы данных", semester: 3, grade: 5 },
  { subject: "Операционные системы", semester: 2, grade: 3 },
  { subject: "Веб-разработка", semester: 4, grade: 5 },
  { subject: "Тестирование ПО", semester: 4, grade: 4 },
];

function getGradesBySemester(gradesList, semester) {
  return gradesList.filter((item) => item.semester === semester);
}

function getAverageGrade(gradesList) {
  if (!Array.isArray(gradesList) || gradesList.length === 0) {
    return 0;
  }

  const sum = gradesList.reduce((acc, item) => acc + item.grade, 0);
  return sum / gradesList.length;
}

function getYearGrades(gradesList) {
  return gradesList.filter((item) => item.semester === 3 || item.semester === 4);
}

const semester3 = getGradesBySemester(grades, 3);
const semester4 = getGradesBySemester(grades, 4);
const yearGrades = getYearGrades(grades);

console.log("Семестр 3:", semester3);
console.log("Средний балл (3 семестр):", getAverageGrade(semester3));

console.log("Семестр 4:", semester4);
console.log("Средний балл (4 семестр):", getAverageGrade(semester4));

console.log("Итог за год (3 и 4 семестры, без 2-го):", yearGrades);
console.log("Средний балл за год (3 и 4 семестры):", getAverageGrade(yearGrades));
// 1. Средний балл за конкретный семестр
function getAverageGradeBySemester(gradesList, semester) {
  const filtered = getGradesBySemester(gradesList, semester);
  return getAverageGrade(filtered);
}

// Пример стрелочной функции 
const getGradesBySemesterArrow = (gradesList, semester) =>
  gradesList.filter((item) => item.semester === semester);

// 3. Предмет с максимальной оценкой
function getBestSubject(gradesList) {
  if (!Array.isArray(gradesList) || gradesList.length === 0) {
    return null;
  }

  return gradesList.reduce((best, current) =>
    current.grade > best.grade ? current : best
  );
}

// Проверки в консоли
console.log("Средний балл (3 семестр):", getAverageGradeBySemester(grades, 3));
console.log("Лучший предмет:", getBestSubject(grades));

// Примеры map() и filter() для контрольного вопроса
const subjectTitles = grades.map((item) => `${item.subject} (${item.grade})`);
const highGrades = grades.filter((item) => item.grade >= 5);
console.log("map (названия с оценкой):", subjectTitles);
console.log("filter (отличные оценки):", highGrades);

// Шаги 1–2 + ДЗ: форма логина и подсветка пустых полей
const form = document.querySelector(".login-form");
const message = document.querySelector("#login-message");
const loginInput = document.querySelector("#login");
const passwordInput = document.querySelector("#pwd");

if (form && message && loginInput && passwordInput) {
  [loginInput, passwordInput].forEach((input) => {
    input.addEventListener("input", () => {
      if (input.value.trim() !== "") {
        input.classList.remove("input--error");
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const login = loginInput.value;
    const password = passwordInput.value;

    const isLoginEmpty = login.trim() === "";
    const isPasswordEmpty = password.trim() === "";

    loginInput.classList.toggle("input--error", isLoginEmpty);
    passwordInput.classList.toggle("input--error", isPasswordEmpty);

    const text = validateLogin(login, password);
    message.textContent = text;

    const isSuccess = login === "Mukhortova" && password === "124578";
    message.classList.toggle("message--success", isSuccess);
    message.classList.toggle("message--error", !isSuccess);
  });
}

// Шаг 4 + ДЗ: переключение всех вкладок одним обработчиком
const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

if (tabButtons.length > 0 && tabPanels.length > 0) {
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("is-active"));
      tabPanels.forEach((p) => p.classList.add("is-hidden"));

      btn.classList.add("is-active");
      const targetPanel = document.querySelector(btn.dataset.target);
      if (targetPanel) {
        targetPanel.classList.remove("is-hidden");
      }
    });
  });
}

// Шаг 5: рендер списка оценок
const gradesListEl = document.querySelector("#grades-list");

if (gradesListEl && typeof grades !== "undefined") {
  gradesListEl.innerHTML = "";
  grades.forEach((g) => {
    const item = document.createElement("li");
    item.textContent = `${g.subject} — ${g.grade}`;
    gradesListEl.appendChild(item);
  });
}
