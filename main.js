// الخطوة 2: الكلاس مع الحماية Private Fields
class Student {
  #name;
  #grades;
  #attendance;

  constructor(name, g1, g2, g3, attendance) {
    if (typeof name !== "string" || name.trim() === "") {
      throw new Error("اسم الطالب لا يمكن أن يكون فارغاً");
    }
    this.#name = name.trim();
    this.grades = [g1, g2, g3];
    this.attendance = attendance;
  }

  set grades(arr) {
    arr.forEach(g => {
      if (g === "" || isNaN(g) || g < 0 || g > 100) {
        throw new Error("الدرجات يجب أن تكون أرقام بين 0 و 100");
      }
    });
    this.#grades = arr.map(Number);
  }
  get grades() { return [...this.#grades]; }

  set attendance(val) {
    if (val === "" || isNaN(val) || val < 0 || val > 100) {
      throw new Error("نسبة الحضور يجب أن تكون رقم بين 0 و 100");
    }
    this.#attendance = Number(val);
  }
  get attendance() { return this.#attendance; }

  get name() { return this.#name; }
  get average() {
    return this.#grades.reduce((a, b) => a + b, 0) / this.#grades.length;
  }
}

// دالة تمنع تنفيذ أي HTML داخل الاسم (حماية XSS)
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// الخطوة 3: DOM & Try/Catch
const studentsList = [];
const nameInput = document.getElementById('studentName');
const g1Input = document.getElementById('grade1');
const g2Input = document.getElementById('grade2');
const g3Input = document.getElementById('grade3');
const attInput = document.getElementById('attendance');
const errorBox = document.getElementById('errorBox');
const studentsListBox = document.getElementById('studentsListBox');
const reportBox = document.getElementById('reportBox');

document.getElementById('addBtn').onclick = function () {
  errorBox.classList.add('d-none');
  try {
    const student = new Student(
      nameInput.value,
      g1Input.value,
      g2Input.value,
      g3Input.value,
      attInput.value
    );
    studentsList.push(student);
    displayStudents();
    nameInput.value = g1Input.value = g2Input.value = g3Input.value = attInput.value = "";
  } catch (error) {
    errorBox.textContent = error.message;
    errorBox.classList.remove('d-none');
  }
};

function displayStudents() {
  if (studentsList.length === 0) {
    studentsListBox.textContent = "لم يتم إضافة أي طلاب بعد";
    return;
  }
  studentsListBox.innerHTML = studentsList.map(s =>
    `<div class="alert alert-info p-2">👨‍🎓 ${escapeHTML(s.name)} - المتوسط: ${s.average.toFixed(2)}</div>`
  ).join("");
}

// الخطوة 4: لجنة الرأفة Filter + Map + Reduce
document.getElementById('raafaBtn').onclick = function () {
  const failedStudents = studentsList.filter(s => s.average >= 40 && s.average < 50);

  if (failedStudents.length === 0) {
    reportBox.innerHTML = `<p class="text-success fw-bold">لا يوجد طلاب متعثرين يحتاجون للرأفة</p>`;
    return;
  }

  const afterRaafa = failedStudents.map(s => s.average + 5);
  const total = afterRaafa.reduce((sum, avg) => sum + avg, 0);
  const generalAvg = total / afterRaafa.length;

  reportBox.innerHTML = `
    <div class="alert alert-success">
      <p><strong>عدد الطلاب المتعثرين:</strong> ${failedStudents.length}</p>
      <p><strong>أسماؤهم:</strong> ${failedStudents.map(s => escapeHTML(s.name)).join(' - ')}</p>
      <p><strong>المتوسط العام بعد الرأفة:</strong> ${generalAvg.toFixed(2)}</p>
    </div>
  `;
};
