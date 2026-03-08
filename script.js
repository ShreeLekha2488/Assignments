function calculateGrade() {
    let name = document.getElementById("name").value;
    let score = Number(document.getElementById("score").value);
    let result = document.getElementById("result");
    
  
    let grade;

    if (score >= 90) {
    grade = "A";
} else if (score >= 70) {
    grade = "B";
} else if (score >= 50) {
    grade = "C";
} else if (score >= 35) {
    grade = "D";
} else {
    grade = "Fail";
}

    result.innerHTML = name + " you have scored Grade: " + grade;
}