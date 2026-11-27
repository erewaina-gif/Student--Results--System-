// ========================================
// الخطوة 2: الكبسلة وحماية البيانات - Class
// ========================================
class Student {
  // الحقول المخفية Private Fields
  #name;
  #grades;
  #attendance;

  constructor(name, g1, g2, g3, attendance) {
    // فحص الاسم
    if(name.trim() === "") {
      throw new Error("خطأ: اسم الطالب لا يمكن أن يكون فارغاً");
    }
    this.#name = name;
    
    // استخدم الـ setter عشان يفحص الدرجات
    this.grades = [g1, g2, g3]; 
    this.attendance = attendance; 
  }

  // Setter للدرجات - حارس الأمان
  set grades(arr) {
    arr.forEach(g => {
      // لو فاضي أو مش رقم أو أقل من 0 أو أكبر من 100
      if (g === "" || isNaN(g) || g < 0 || g > 100) {
        throw new Error("خطأ: الدرجات يجب أن تكون أرقام بين 0 و 100");
      }
    });
    this.#grades = arr.map(Number); // حولهم لأرقام
  }

  // Setter للحضور - حارس الأمان
  set attendance(val) {
    if (val === "" || isNaN(val) || val < 0 || val > 100) {
      throw new Error("خطأ: نسبة الحضور يجب أن تكون رقم بين 0 و 100");
    }
    this.#attendance = Number(val);
  }

  // Getters للقراءة فقط
  get name() { 
    return this.#name; 
  }
  
  get average() {
    const sum = this.#grades.reduce((a, b) => a + b, 0);
    return sum / this.#grades.length;
  }
}

// ========================================
// الخطوة 3: التفاعل مع الشاشة DOM & Try/Catch
// ========================================

// 1. مصفوفة فارغة لحفظ الطلاب
const studentsList = [];

// 2. الامساك بكل عناصر الشاشة
const nameInput = document.getElementById('studentName');
const g1Input = document.getElementById('grade1');
const g2Input = document.getElementById('grade2');
const g3Input = document.getElementById('grade3');
const attInput = document.getElementById('attendance');
const errorBox = document.getElementById('errorBox');
const studentsListBox = document.getElementById('studentsListBox');
const reportBox = document.getElementById('reportBox');
const addBtn = document.getElementById('addBtn');
const raafaBtn = document.getElementById('raafaBtn');

// 3. عند الضغط على زر "إضافة طالب"
addBtn.onclick = function() {
  // اخفي رسالة الخطأ القديمة
  errorBox.classList.add('d-none'); 
  
  // شبكة الأمان try catch
  try {
    // حاول تخليق كائن جديد من الكلاس
    const student = new Student(
      nameInput.value,
      g1Input.value,
      g2Input.value,
      g3Input.value,
      attInput.value
    );
    
    // لو نجح ادفعه في المصفوفة
    studentsList.push(student);
    
    // اعرض الطلاب
    displayStudents();
    
    // فضي حقول الإدخال
    nameInput.value = "";
    g1Input.value = "";
    g2Input.value = "";
    g3Input.value = "";
    attInput.value = "";
    
  } catch (error) {
    // لو فشل التقط الخطأ واعرضه في الشاشة
    errorBox.textContent = error.message;
    errorBox.classList.remove('d-none');
  }
}

// دالة لعرض الطلاب في الصندوق
function displayStudents() {
  if(studentsList.length === 0) {
    studentsListBox.innerHTML = "لم يتم إضافة أي طلاب بعد";
    return;
  }
  
  studentsListBox.innerHTML = studentsList.map(s => 
    `<div class="alert alert-info p-2 mb-2">
      👨‍🎓 الاسم: ${s.name} - المتوسط: ${s.average.toFixed(2)}
    </div>`
  ).join("");
}

// ========================================
// الخطوة 4: لجنة الرأفة Array Methods
// ========================================
raafaBtn.onclick = function() {
  // 1. Filter: استخرج الطلاب المتعثرين متوسطهم من 40 لـ 49
  const failedStudents = studentsList.filter(s => s.average >= 40 && s.average < 50);
  
  // لو مفيش حد
  if (failedStudents.length === 0) {
    reportBox.innerHTML = `<p class="text-success fw-bold">لا يوجد طلاب متعثرين يحتاجون للرأفة</p>`;
    return;
  }

  // 2. Map: أضف 5 درجات رأفة لكل طالب
  const afterRaafa = failedStudents.map(s => s.average + 5);

  // 3. Reduce: اجمع المتوسطات الجديدة واقسمها - مع حماية القسمة على صفر
  const total = afterRaafa.reduce((sum, avg) => sum + avg, 0);
  const generalAvg = total / afterRaafa.length;

  // 4. الطباعة ب Template Literals داخل HTML
  reportBox.innerHTML = `
    <div class="alert alert-success">
      <p><strong>عدد الطلاب المتعثرين:</strong> ${failedStudents.length}</p>
      <p><strong>أسماؤهم:</strong> ${failedStudents.map(s => s.name).join(' - ')}</p>
      <p><strong>المتوسط العام بعد الرأفة:</strong> ${generalAvg.toFixed(2)}</p>
    </div>
  `;
}