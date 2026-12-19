
// SAVE JOB - PERMANENT STORAGE

let saveButtons = document.querySelectorAll(".save-btn");

let savedJobs = JSON.parse(
    localStorage.getItem("savedJobs") || "[]"
);

// Show saved status when page loads
saveButtons.forEach(function(button) {

    let jobCard = button.closest(".job-card");
    let jobName = jobCard.querySelector("h3").innerText;

    if (savedJobs.includes(jobName)) {
        button.classList.add("saved");
        button.innerText = "♥ Saved";
    }

    // Save or remove job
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

