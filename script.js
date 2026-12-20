// MOBILE MENU

let menuBtn = document.getElementById("menuBtn");
let navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("active");
    });


    // JOB SEARCH

    let searchInput = document.getElementById("searchInput");
    let categoryFilter = document.getElementById("categoryFilter");
    let searchBtn = document.getElementById("searchBtn");

    let jobCards = document.querySelectorAll(".job-card");
    let noResults = document.getElementById("noResults");

    function searchJobs() {

        let searchText = searchInput.value.toLowerCase();
            let category = categoryFilter.value;

                let found = 0;

                    jobCards.forEach(function(job) {

                            let jobText = job.innerText.toLowerCase();
                                    let jobCategory = job.dataset.category;

                                            let matchesText = jobText.includes(searchText);
                                                    let matchesCategory =
                                                                category === "all" ||
                                                                            category === jobCategory;

                                                                                    if (matchesText && matchesCategory) {

                                                                                                job.style.display = "block";
                                                                                                            found++;

                                                                                                                    } else {

                                                                                                                                job.style.display = "none";

                                                                                                                                        }

                                                                                                                                            });

                                                                                                                                                noResults.style.display =
                                                                                                                                                        found === 0 ? "block" : "none";

                                                                                                                                                        }

                                                                                                                                                        searchBtn.addEventListener("click", searchJobs);


                                                                                                                                                        // LIVE SEARCH

                                                                                                                                                        searchInput.addEventListener("input", searchJobs);

                                                                                                                                                        categoryFilter.addEventListener(
                                                                                                                                                            "change",
                                                                                                                                                                searchJobs
                                                                                                                                                                );


                                                                                                                                                                // LOGIN MODAL

                                                                                                                                                                let loginModal = document.getElementById("loginModal");
                                                                                                                                                                let loginBtn = document.getElementById("loginBtn");
                                                                                                                                                                let closeLogin = document.getElementById("closeLogin");

                                                                                                                                                                loginBtn.addEventListener("click", function() {
                                                                                                                                                                    loginModal.style.display = "flex";
                                                                                                                                                                    });

                                                                                                                                                                    closeLogin.addEventListener("click", function() {
                                                                                                                                                                        loginModal.style.display = "none";
                                                                                                                                                                        });


                                                                                                                                                                        // REGISTER MODAL

                                                                                                                                                                        let registerModal =
                                                                                                                                                                            document.getElementById("registerModal");

                                                                                                                                                                            let showRegister =
                                                                                                                                                                                document.getElementById("showRegister");

                                                                                                                                                                                let closeRegister =
                                                                                                                                                                                    document.getElementById("closeRegister");

                                                                                                                                                                                    showRegister.addEventListener("click", function() {

                                                                                                                                                                                        loginModal.style.display = "none";
                                                                                                                                                                                            registerModal.style.display = "flex";

                                                                                                                                                                                            });

                                                                                                                                                                                            closeRegister.addEventListener("click", function() {
                                                                                                                                                                                                registerModal.style.display = "none";
                                                                                                                                                                                                });


                                                                                                                                                                                                // REGISTER FORM

                                                                                                                                                                                                let registerForm =
                                                                                                                                                                                                    document.getElementById("registerForm");

                                                                                                                                                                                                    registerForm.addEventListener("submit", function(event) {

                                                                                                                                                                                                        event.preventDefault();

                                                                                                                                                                                                            let name =
                                                                                                                                                                                                                    document.getElementById("registerName").value;

                                                                                                                                                                                                                        let email =
                                                                                                                                                                                                                                document.getElementById("registerEmail").value;

                                                                                                                                                                                                                                    let password =
                                                                                                                                                                                                                                            document.getElementById("registerPassword").value;

                                                                                                                                                                                                                                                if (password.length < 6) {

                                                                                                                                                                                                                                                        alert("Password must have 6 characters!");

                                                                                                                                                                                                                                                                return;

                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                        localStorage.setItem("userName", name);
                                                                                                                                                                                                                                                                            localStorage.setItem("userEmail", email);
                                                                                                                                                                                                                                                                                localStorage.setItem("userPassword", password);

                                                                                                                                                                                                                                                                                    alert("Registration successful!");

                                                                                                                                                                                                                                                                                        registerModal.style.display = "none";

                                                                                                                                                                                                                                                                                            registerForm.reset();

                                                                                                                                                                                                                                                                                            });


                                                                                                                                                                                                                                                                                            // LOGIN FORM

                                                                                                                                                                                                                                                                                            let loginForm =
                                                                                                                                                                                                                                                                                                document.getElementById("loginForm");

                                                                                                                                                                                                                                                                                                loginForm.addEventListener("submit", function(event) {

                                                                                                                                                                                                                                                                                                    event.preventDefault();

                                                                                                                                                                                                                                                                                                        let email =
                                                                                                                                                                                                                                                                                                                document.getElementById("loginEmail").value;

                                                                                                                                                                                                                                                                                                                    let password =
                                                                                                                                                                                                                                                                                                                            document.getElementById("loginPassword").value;

                                                                                                                                                                                                                                                                                                                                let savedEmail =
                                                                                                                                                                                                                                                                                                                                        localStorage.getItem("userEmail");

                                                                                                                                                                                                                                                                                                                                            let savedPassword =
                                                                                                                                                                                                                                                                                                                                                    localStorage.getItem("userPassword");

                                                                                                                                                                                                                                                                                                                                                        if (
                                                                                                                                                                                                                                                                                                                                                                email === savedEmail &&
                                                                                                                                                                                                                                                                                                                                                                        password === savedPassword &&
                                                                                                                                                                                                                                                                                                                                                                                savedEmail !== null
                                                                                                                                                                                                                                                                                                                                                                                    ) {

                                                                                                                                                                                                                                                                                                                                                                                            alert("Welcome to CareerConnect!");

                                                                                                                                                                                                                                                                                                                                                                                                    loginModal.style.display = "none";

                                                                                                                                                                                                                                                                                                                                                                                                            loginForm.reset();

                                                                                                                                                                                                                                                                                                                                                                                                                } else {

                                                                                                                                                                                                                                                                                                                                                                                                                        alert("Invalid email or password!");

                                                                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                                                                            });


                                                                                                                                                                                                                                                                                                                                                                                                                            // APPLY FOR JOB

                                                                                                                                                                                                                                                                                                                                                                                                                            let applyModal =
                                                                                                                                                                                                                                                                                                                                                                                                                                document.getElementById("applyModal");

                                                                                                                                                                                                                                                                                                                                                                                                                                let closeApply =
                                                                                                                                                                                                                                                                                                                                                                                                                                    document.getElementById("closeApply");

                                                                                                                                                                                                                                                                                                                                                                                                                                    let applyButtons =
                                                                                                                                                                                                                                                                                                                                                                                                                                        document.querySelectorAll(".apply-btn");

                                                                                                                                                                                                                                                                                                                                                                                                                                        let jobTitle =
                                                                                                                                                                                                                                                                                                                                                                                                                                            document.getElementById("jobTitle");

                                                                                                                                                                                                                                                                                                                                                                                                                                            applyButtons.forEach(function(button) {

                                                                                                                                                                                                                                                                                                                                                                                                                                                button.addEventListener("click", function() {

                                                                                                                                                                                                                                                                                                                                                                                                                                                        jobTitle.value = button.dataset.job;

                                                                                                                                                                                                                                                                                                                                                                                                                                                                applyModal.style.display = "flex";

                                                                                                                                                                                                                                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                                                                                                                                                                                                                                    closeApply.addEventListener("click", function() {
                                                                                                                                                                                                                                                                                                                                                                                                                                                                        applyModal.style.display = "none";
                                                                                                                                                                                                                                                                                                                                                                                                                                                                        });


                                                                                                                                                                                                                                                                                                                                                                                                                                                                        // APPLICATION FORM

                                                                                                                                                                                                                                                                                                                                                                                                                                                                        let applyForm =
                                                                                                                                                                                                                                                                                                                                                                                                                                                                            document.getElementById("applyForm");

                                                                                                                                                                                                                                                                                                                                                                                                                                                                            applyForm.addEventListener("submit", function(event) {

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                event.preventDefault();

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    let applicantName =
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            document.getElementById("applicantName").value;

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                let applicantEmail =
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        document.getElementById("applicantEmail").value;

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            let appliedJob =
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    document.getElementById("jobTitle").value;

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        let application = {

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                name: applicantName,

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        email: applicantEmail,

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                job: appliedJob

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    };

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        let applications =
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                JSON.parse(
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            localStorage.getItem("applications") || "[]"
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    );

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        applications.push(application);

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            localStorage.setItem(
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    "applications",
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            JSON.stringify(applications)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                );

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    alert("Application submitted successfully!");

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        applyForm.reset();

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            applyModal.style.display = "none";

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            });


                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            

// SAVE JOB - PERMANENT STORAGE

let saveButtons = document.querySelectorAll(".save-btn");

let savedJobs = JSON.parse(
    localStorage.getItem("savedJobs") || "[]"
);

saveButtons.forEach(function(button) {

    let jobCard = button.closest(".job-card");
    let jobName = jobCard.querySelector("h3").innerText;

    if (savedJobs.includes(jobName)) {
        button.classList.add("saved");
        button.innerText = "♥ Saved";
    }

    button.addEventListener("click", function() {

        if (savedJobs.includes(jobName)) {

            savedJobs = savedJobs.filter(function(job) {
                return job !== jobName;
            });

            button.classList.remove("saved");
            button.innerText = "♡ Save Job";

        } else {

            savedJobs.push(jobName);

            button.classList.add("saved");
            button.innerText = "♥ Saved";

        }

        localStorage.setItem(
            "savedJobs",
            JSON.stringify(savedJobs)
        );

    });

});
// DISPLAY SAVED JOBS IN DASHBOARD

let savedJobsGrid = document.getElementById("savedJobsGrid");
let emptySavedJobs = document.getElementById("emptySavedJobs");

function displaySavedJobs() {

    savedJobsGrid.innerHTML = "";

    if (savedJobs.length === 0) {
        emptySavedJobs.style.display = "block";
        return;
    }

    emptySavedJobs.style.display = "none";

    savedJobs.forEach(function(jobName) {

        let jobCard = document.createElement("div");

        jobCard.className = "job-card";

        let heading = document.createElement("h3");
        heading.innerText = jobName;

        let text = document.createElement("p");
        text.innerText = "Saved Job";

        jobCard.appendChild(heading);
        jobCard.appendChild(text);

        savedJobsGrid.appendChild(jobCard);

    });
}

displaySavedJobs();
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          
