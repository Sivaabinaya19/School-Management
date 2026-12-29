let stdStudents = JSON.parse(localStorage.getItem("stdStudents")) || [

    { name: "Avanthika", marks: [78, 85, 91, 67, 88] }
    ,
    { name: "Siva Abinaya", marks: [92, 88, 95, 90, 93] }
    ,
    { name: "Raja", marks: [70, 75, 68, 82, 77] }
    ,
    { name: "Jeya", marks: [45, 38, 52, 60, 49] }
    ,
    { name: "Akshaya", marks: [84, 79, 88, 91, 86] }
];

let stdFilter = "all";
let stdEditIndex = null;

const stdList = document.getElementById("stdList");
const stdSearch = document.getElementById("stdSearch");
const stdBg = document.getElementById("stdBg");
const stdForm = document.getElementById("stdForm");
const stdName = document.getElementById("stdName");
const stdMarkInputs = document.getElementById("stdMarkInputs");

function stdSaveToLocalStorage() {
    localStorage.setItem("stdStudents", JSON.stringify(stdStudents));
}

for (let i = 1; i <= 5; i++) {
    stdMarkInputs.insertAdjacentHTML("beforeend",
        `<div class="std-mark-box">
        <input class="std-mark-input" type="number" min="0" max="100" step="1" placeholder="Subject ${i} mark" required>
        <span class="std-mark-range">0 - 100</span>
        </div>`
    );
}

const stdMarkFields = [...document.querySelectorAll(".std-mark-input")];

function stdTotal(student) {
    return student.marks.reduce((sum, mark) => sum + mark, 0);
}

function stdAverage(student) {
    return stdTotal(student) / student.marks.length;
}

function stdGrade(average) {
    if (average >= 90) return "A";
    if (average >= 80) return "B";
    if (average >= 70) return "C";
    if (average >= 60) return "D";
    return "F";
}

function stdPassed(student) {
    return student.marks.every(mark => mark >= 35);
}

function stdHighest(student) {
    return Math.max(...student.marks);
}

function stdLowest(student) {
    return Math.min(...student.marks);
}

function stdClassAverage() {
    if (stdStudents.length === 0) return 0;

    const total = stdStudents.reduce((sum, student) => {
        return sum + stdAverage(student);
    }, 0);

    return total / stdStudents.length;
}

function stdGradeClass(grade) {
    return grade === "C" ? "std-grade-c" :
           grade === "D" ? "std-grade-d" :
           grade === "F" ? "std-grade-f" : "";
}
function stdGetVisible() {
    const search = stdSearch.value.trim().toLowerCase();
    return stdStudents.filter(student => {
        const nameMatches = student.name.toLowerCase().includes(search);
        const average = stdAverage(student);
        const passed = stdPassed(student);

        let filterMatches = true;

        if (stdFilter === "above") filterMatches = average >= 80;
        if (stdFilter === "passed") filterMatches = passed;
        if (stdFilter === "failed") filterMatches = !passed;

        return nameMatches && filterMatches;
    });
}

function stdRenderCards() {
    const visible = stdGetVisible();
    document.getElementById("stdCount").textContent = `Showing ${visible.length} of ${stdStudents.length} students`;

    if (visible.length === 0) {
        stdList.innerHTML = `
            <div class="std-empty">
                <div class="empty-icon">👤</div>
                <div class="empty-title">No students available</div>
            </div>
        `;
        return;
    }

    stdList.innerHTML = visible.map(student => {
        const average = stdAverage(student);
        const grade = stdGrade(average);
        const passed = stdPassed(student);
        const topper = stdStudents.every(other => stdAverage(other) <= average);
        const index = stdStudents.indexOf(student);

        return `<article class="std-card">
                <div class="std-card-header">
                    <div class="std-person">${(student.name.charAt(0).toUpperCase())}</div>
                    <div class="std-student-info">
                        <div class="std-name">
                            ${(student.name)}
                            ${topper ? '<span class="std-crown">👑</span>' : ''}
                        </div>
                        <span class="std-grade ${stdGradeClass(grade)}">Grade ${grade}</span>
                    </div>
                </div>

                <div class="std-marks">
                    <div class="std-row">
                        <span>Marks</span>
                        <strong>${student.marks.join(", ")}</strong>
                    </div>
                    <div class="std-row">
                        <span>Total</span>
                        <strong>${stdTotal(student)}</strong>
                    </div>
                    <div class="std-row">
                        <span>Average</span>
                        <strong>${average.toFixed(2)}</strong>
                    </div>
                    <div class="std-row">
                        <span>Highest</span>
                        <strong>${stdHighest(student)}</strong>
                    </div>
                    <div class="std-row">
                        <span>Lowest</span>
                        <strong>${stdLowest(student)}</strong>
                    </div>
                </div>

                <div class="std-result ${passed ? "" : "std-fail"}">
                    Status : ${passed ? "PASS" : "FAIL"}
                </div>

                <div class="std-actions">
                    <button class="std-action-button" data-edit="${index}" title="Edit student">✎</button>
                    <button class="std-action-button" data-delete="${index}" title="Delete student">🗑️</button>
                </div>
            </article>`;
    }).join("");
}

function stdRenderSummary() {
    const total = stdStudents.length;
    const passed = stdStudents.filter(stdPassed).length;
    const average = stdClassAverage();

    document.getElementById("stdTotal").textContent = total;
    document.getElementById("stdAverage").textContent = average.toFixed(2);
    document.getElementById("stdPassed").textContent = passed;
    document.getElementById("stdFailed").textContent = total - passed;
}
function stdRenderTopper() {
    const box = document.getElementById("stdTopper");

    if (stdStudents.length === 0) {
        box.innerHTML = '<div class="std-empty">No students available</div>';
        return;
    }
    const highestAverage = Math.max(...stdStudents.map(student => stdAverage(student)));
    const toppers = stdStudents.filter(student =>stdAverage(student) === highestAverage);

    box.innerHTML = toppers.map(topper => {
        const average = stdAverage(topper);
        const grade = stdGrade(average);

        return `<div class="std-topper-content">
                <div class="std-topper-person">
                    ${topper.name.charAt(0).toUpperCase()}
                </div>
                <div class="std-topper-info">
                    <div class="std-topper-name">
                        ${(topper.name)} 👑
                    </div>
                    <div class="std-topper-score">
                        Average
                        <div class="std-topper-average">
                            ${average.toFixed(2)}
                        </div>
                        Grade ${grade}
                    </div>
                </div>
            </div>`;
    }).join("");
}

function stdMakeRow(student, index) {
    const average = stdAverage(student);
    const grade = stdGrade(average);

    return `<tr>
                <td>${index + 1}</td>
                <td>${(student.name)}</td>
                <td>${average.toFixed(2)}</td>
                <td>
                    <span class="std-table-grade ${stdGradeClass(grade)}">${grade}</span>
                </td>
            </tr>
`;
}

function stdRenderTables() {
    const classAverage = stdClassAverage();

    const above = stdStudents
        .filter(student => stdAverage(student) > classAverage)
        .sort((a, b) => stdAverage(b) - stdAverage(a));

    const alphabetical = [...stdStudents].sort((a, b) =>
        a.name.localeCompare(b.name)
    );

    document.getElementById("stdAbove").innerHTML = above.length ? above.map(stdMakeRow).join("")
        : '<tr><td class="std-table-empty" colspan="4">No students above class average</td></tr>';

    document.getElementById("stdAlphabetical").innerHTML = alphabetical.length ? alphabetical.map(stdMakeRow).join("")
        : '<tr><td class="std-table-empty" colspan="4">No students available</td></tr>';
}

function stdRender() {
    stdRenderSummary();
    stdRenderCards();
    stdRenderTopper();
    stdRenderTables();
}

function stdOpenModal(student = null) {
    stdEditIndex = student ? stdStudents.indexOf(student) : null;
    document.getElementById("stdTitle").textContent = student ? "Edit Student" : "Add New Student";
    document.getElementById("stdSave").textContent = student ? "Save Changes" : "Add Student";
    stdName.value = student ? student.name : "";
    stdMarkFields.forEach((field, index) => {
        field.value = student ? student.marks[index] : "";
    });
    document.getElementById("stdNameError").style.display = "none";
    document.getElementById("stdMarksError").style.display = "none";
    stdBg.classList.add("std-show");
    stdName.focus();
}

function stdCloseModal() {
    stdBg.classList.remove("std-show");
    stdForm.reset();
    stdEditIndex = null;
}

document.getElementById("stdOpenAdd").addEventListener("click", () => {
    stdOpenModal();
});

document.getElementById("stdClose").addEventListener("click", stdCloseModal);
document.getElementById("stdCancel").addEventListener("click", stdCloseModal);

document.addEventListener("keydown", event => {
    if (event.key === "Escape") stdCloseModal();
});

stdForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = stdName.value.trim();
    const marks = stdMarkFields.map(field => field.value.trim());
    const nameError = document.getElementById("stdNameError");
    const marksError = document.getElementById("stdMarksError");

    nameError.style.display = name ? "none" : "block";

    const validMarks = marks.every(mark =>
        mark !== "" &&
        Number.isFinite(Number(mark)) &&
        Number(mark) >= 0 &&
        Number(mark) <= 100
    );

    marksError.style.display = validMarks ? "none" : "block";

    if (!name || !validMarks) 
    return;

    const studentData = {
        name,
        marks: marks.map(Number)
    };

    if (stdEditIndex !== null) {
        stdStudents[stdEditIndex] = studentData;
    } 
    else {
        stdStudents.push(studentData);
    }

    stdSaveToLocalStorage();
    stdCloseModal();
    stdRender();
});

stdList.addEventListener("click", event => {
    const editButton = event.target.closest("[data-edit]");
    const deleteButton = event.target.closest("[data-delete]");

    if (editButton) {
        const index = Number(editButton.dataset.edit);
        const student = stdStudents[index];

        if (student) stdOpenModal(student);
    }

    if (deleteButton) {
        const index = Number(deleteButton.dataset.delete);
        const student = stdStudents[index];

        if (student && confirm(`Delete ${student.name}?`)) {
            stdStudents.splice(index, 1);
            stdSaveToLocalStorage();
            stdRender();
        }
    }
});

stdSearch.addEventListener("input", stdRenderCards);

document.querySelectorAll(".std-filter").forEach(button => {
    button.addEventListener("click", () => {
        stdFilter = button.dataset.filter;

        document.querySelectorAll(".std-filter").forEach(item => {
            item.classList.toggle("std-active", item === button);
        });

        stdRenderCards();
    });
});

if (localStorage.getItem("stdStudents") === null) {
    stdSaveToLocalStorage();
}

stdRender();