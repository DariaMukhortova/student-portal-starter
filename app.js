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
  { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
  { subject: "Базы данных", semester: 3, grade: 4 },
  { subject: "Операционные системы", semester: 2, grade: 4 },
];

// Шаг 4. Функции работы с оценками
function getGradesBySemester(gradesList, semester) {
  return gradesList.filter((item) => item.semester === semester);
}

function getAverageGrade(gradesList) {
  if (gradesList.length === 0) {
    return 0;
  }

  const sum = gradesList.reduce((acc, item) => acc + item.grade, 0);
  return sum / gradesList.length;
}

console.log("Семестр 3:", getGradesBySemester(grades, 3));
console.log("Средний балл:", getAverageGrade(grades));
console.log("Средний балл (3 семестр):", getAverageGrade(getGradesBySemester(grades, 3)));

// 1. Средний балл за конкретный семестр
function getAverageGradeBySemester(gradesList, semester) {
  const filtered = getGradesBySemester(gradesList, semester);
  return getAverageGrade(filtered);
}

// Пример стрелочной функции (переписанный вариант из лабораторной работы №3)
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
