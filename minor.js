// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    loadStudents();
    setupEventListeners();
});

function setupEventListeners() {
    const form = document.getElementById('studentForm');
    const submitBtn = document.getElementById('submitBtn');
    const cancelBtn = document.getElementById('cancelBtn');

    form.addEventListener('submit', handleFormSubmit);
    cancelBtn.addEventListener('click', resetForm);
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('studentId').value;
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const age = document.getElementById('age').value;

    const student = { name, email, age };

    if (id === '') {
        // Create new student
        createStudent(student);
    } else {
        // Update existing student
        updateStudent(id, student);
    }

    resetForm();
    loadStudents();
}

function createStudent(student) {
    let students = getStudentsFromStorage();
    const newId = Date.now().toString(); // Simple unique ID using timestamp
    students.push({ id: newId, ...student });
    saveStudentsToStorage(students);
    alert('Student added successfully!');
}

function updateStudent(id, student) {
    let students = getStudentsFromStorage();
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
        students[index] = { id, ...student };
        saveStudentsToStorage(students);
        alert('Student updated successfully!');
    }
}

function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student?')) {
        let students = getStudentsFromStorage();
        students = students.filter(s => s.id !== id);
        saveStudentsToStorage(students);
        loadStudents();
        alert('Student deleted successfully!');
    }
}

function editStudent(id) {
    let students = getStudentsFromStorage();
    const student = students.find(s => s.id === id);
    if (student) {
        document.getElementById('studentId').value = student.id;
        document.getElementById('name').value = student.name;
        document.getElementById('email').value = student.email;
        document.getElementById('age').value = student.age;
        
        document.getElementById('submitBtn').textContent = 'Update Student';
        document.getElementById('cancelBtn').style.display = 'inline-block';
    }
}

function resetForm() {
    document.getElementById('studentForm').reset();
    document.getElementById('studentId').value = '';
    document.getElementById('submitBtn').textContent = 'Add Student';
    document.getElementById('cancelBtn').style.display = 'none';
}

function loadStudents() {
    const students = getStudentsFromStorage();
    const tbody = document.getElementById('studentsBody');
    
    if (students.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="no-data">No students found. Add one above!</td></tr>';
        return;
    }

    tbody.innerHTML = students.map(student => `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.age}</td>
            <td>
                <button class="edit-btn" onclick="editStudent('${student.id}')">Edit</button>
                <button class="delete-btn" onclick="deleteStudent('${student.id}')">Delete</button>
            </td>
        </tr>
    `).join('');
}

function getStudentsFromStorage() {
    const students = localStorage.getItem('students');
    return students ? JSON.parse(students) : [];
}

function saveStudentsToStorage(students) {
    localStorage.setItem('students', JSON.stringify(students));
}  es code ko kisme run karaye taki ye shi se run ho jaye 