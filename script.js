// 1. Initialize data from LocalStorage or empty array
let employees = JSON.parse(localStorage.getItem('employees')) || [];

const employeeForm = document.getElementById('employee-form');
const employeeTable = document.getElementById('employee-body');
const searchInput = document.getElementById('search-input');

// 2. Function to Render Table
function renderTable(data = employees) {
    employeeTable.innerHTML = ''; // Clear current table content

    data.forEach((emp, index) => {
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>${emp.name}</td>
                <td>${emp.email}</td>
                <td>${emp.dept}</td>
                <td>${emp.position}</td>
                <td>$${Number(emp.salary).toLocaleString()}</td>
                <td>
                    <button class="btn-delete" onclick="deleteEmployee(${index})">Delete</button>
                </td>
            </tr>
        `;
        employeeTable.innerHTML += row;
    });
}

// 3. Handle Form Submission
employeeForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent page reload

    const newEmployee = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        dept: document.getElementById('department').value,
        position: document.getElementById('position').value,
        salary: document.getElementById('salary').value
    };

    employees.push(newEmployee);
    saveAndRefresh();
    employeeForm.reset();
});

// 4. Delete Employee
function deleteEmployee(index) {
    if (confirm("Are you sure you want to remove this employee?")) {
        employees.splice(index, 1);
        saveAndRefresh();
    }
}

// 5. Search/Filter Logic
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = employees.filter(emp => 
        emp.name.toLowerCase().includes(term) || 
        emp.dept.toLowerCase().includes(term)
    );
    renderTable(filtered);
});

// 6. Helper: Save to LocalStorage and update UI
function saveAndRefresh() {
    localStorage.setItem('employees', JSON.stringify(employees));
    renderTable();
}

// Initial render on page load
renderTable();