// Get search input
let searchInput = document.getElementById("searchInput");

// Search jobs function
function searchJobs() {

    // Get entered text
    let searchText = searchInput.value.toLowerCase();

    // Get all job cards
    let jobs = document.querySelectorAll(".job-card");

    // Check every job
    jobs.forEach(function(job) {

        // Get job details
        let jobDetails = job.innerText.toLowerCase();

        // Match search text
        if (jobDetails.includes(searchText)) {

            job.style.display = "block";

        } else {

            job.style.display = "none";

        }

    });

}
