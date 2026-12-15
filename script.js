
function getGrade(average) {
    if (average >= 90) return "A+";
    if (average >= 80) return "A";
    if (average >= 70) return "B";
    if (average >= 60) return "C";
    if (average >= 50) return "D";
    return "F";
}

function calculateGrade() {
    const values = [
        document.getElementById("math").value,
        document.getElementById("english").value,
        document.getElementById("computer").value
    ];

    const marks = values.map(Number);
    const result = document.getElementById("result");

    if (values.some(value => value.trim() === "") ||
        marks.some(mark => !Number.isFinite(mark) ||
            mark < 0 || mark > 100)) {
        result.style.color = "red";
        result.textContent = "Please enter valid marks between 0 and 100.";
        return;
    }

    const total = marks.reduce((sum, mark) => sum + mark, 0);
    const average = total / marks.length;
    const grade = getGrade(average);
    const status = average >= 50 ? "Pass" : "Fail";

    result.style.color = average >= 50 ? "green" : "red";

    result.innerHTML = `
        Total Marks: ${total} / 300 <br>
        Percentage: ${average.toFixed(2)}% <br>
        Grade: ${grade} <br>
        Result: ${status}
    `;
}

// Export the grading function for automated unit testing.
if (typeof module !== "undefined" && module.exports) {
    module.exports = { getGrade };
}
