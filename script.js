window.onload = function() {
    const form = document.querySelector("form");

    form.onsubmit = function(event) {
        event.preventDefault(); 

        const role = form.role.value;

        if (role === "Admin") {
            window.location.href = "admin.html";
            alert("You are logged in as Admin");
        } 
        else if (role === "User"){
            window.location.href = "user.html";
            alert("You are logged in as User");
        } 
        else {
            alert("Please select your role before submitting!");
        }
    }
}
/* ========== PROJECTS PAGE FUNCTIONS ========== */

// Show alert when a project card is clicked
function projectClicked(projectName) {
  alert("You clicked on project: " + projectName);
}


/* ========== STUDENTS PAGE FUNCTIONS ========== */

// Highlight table row on click
function highlightRow(row) {
  row.style.backgroundColor = "#c8e6c9";
}


/* ========== FEEDBACK PAGE FUNCTIONS ========== */

// Thank user when feedback card is clicked
function feedbackClicked() {
  alert("Thank you for reviewing student feedback!");
}


/* ========== DEADLINES PAGE FUNCTIONS ========== */

// Show deadline message
function showDeadline(task, date) {
  alert(task + " deadline is on " + date);
}


/* ========== CONTACT TEAM PAGE FUNCTIONS ========== */

// Email team member
function contactMember(email) {
  window.location.href = "mailto:" + email;
}


/* ========== CONTACT ADMIN PAGE FUNCTIONS ========== */

// Contact admin via email
function contactAdmin() {
  window.location.href = "mailto:admin@college.edu";
}