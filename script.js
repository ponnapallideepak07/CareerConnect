
/* =====================================
   CAREERCONNECT - COMPLETE JAVASCRIPT
   Supabase Authentication + Database
===================================== */

// SUPABASE CLIENT
const db = window.supabaseClient;

if (!db) {
    alert("Supabase connection failed. Please check supabase.js");
}


// =====================================
// MOBILE MENU
// =====================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });
}


// =====================================
// JOB SEARCH
// =====================================

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const searchBtn = document.getElementById("searchBtn");

const jobCards = document.querySelectorAll("#jobGrid .job-card");
const noResults = document.getElementById("noResults");

function searchJobs() {
    if (!searchInput || !categoryFilter) return;

    const searchText = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    let found = 0;

    jobCards.forEach(function (job) {
        const jobText = job.innerText.toLowerCase();
        const jobCategory = job.dataset.category;

        const matchesText = jobText.includes(searchText);
        const matchesCategory =
            category === "all" || category === jobCategory;

        if (matchesText && matchesCategory) {
            job.style.display = "block";
            found++;
        } else {
            job.style.display = "none";
        }
    });

    if (noResults) {
        noResults.style.display = found === 0 ? "block" : "none";
    }
}

if (searchBtn) searchBtn.addEventListener("click", searchJobs);
if (searchInput) searchInput.addEventListener("input", searchJobs);
if (categoryFilter) categoryFilter.addEventListener("change", searchJobs);


// =====================================
// LOGIN MODAL
// =====================================

const loginModal = document.getElementById("loginModal");
const loginBtn = document.getElementById("loginBtn");
const closeLogin = document.getElementById("closeLogin");

if (loginBtn && loginModal) {
    loginBtn.addEventListener("click", function () {
        loginModal.style.display = "flex";
    });
}

if (closeLogin && loginModal) {
    closeLogin.addEventListener("click", function () {
        loginModal.style.display = "none";
    });
}


// =====================================
// REGISTER MODAL
// =====================================

const registerModal = document.getElementById("registerModal");
const showRegister = document.getElementById("showRegister");
const closeRegister = document.getElementById("closeRegister");

if (showRegister && registerModal && loginModal) {
    showRegister.addEventListener("click", function () {
        loginModal.style.display = "none";
        registerModal.style.display = "flex";
    });
}

if (closeRegister && registerModal) {
    closeRegister.addEventListener("click", function () {
        registerModal.style.display = "none";
    });
}


// =====================================
// CURRENT USER
// =====================================

let currentUser = null;

async function getCurrentUser() {
    const { data, error } = await db.auth.getUser();

    if (error) {
        console.error("User error:", error.message);
        return null;
    }

    currentUser = data.user;
    return currentUser;
}


// =====================================
// CREATE USER PROFILE
// =====================================

async function createUserProfile(user, fullName) {
    if (!user) return false;

    const { data: existingProfile, error: readError } =
        await db
            .from("profiles")
            .select("id")
            .eq("id", user.id)
            .maybeSingle();

    if (readError) {
        console.error(readError.message);
        return false;
    }

    if (existingProfile) return true;

    const { error } = await db
        .from("profiles")
        .insert({
            id: user.id,
            full_name: fullName ||
                user.user_metadata?.full_name || "",
            role: "job_seeker"
        });

    if (error) {
        console.error("Profile creation error:", error.message);
        alert("Profile setup failed: " + error.message);
        return false;
    }

    return true;
}


// =====================================
// REGISTER FORM
// =====================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim();
        const password = document.getElementById("registerPassword").value;

        if (!name || !email || password.length < 6) {
            alert("Enter your name, valid email and password (minimum 6 characters).");
            return;
        }

        const { data, error } = await db.auth.signUp({
            email: email,
            password: password,
            options: {
                data: {
                    full_name: name
                }
            }
        });

        if (error) {
            alert(error.message);
            return;
        }

        if (data.session && data.user) {
            const profileCreated =
                await createUserProfile(data.user, name);

            if (!profileCreated) return;

            currentUser = data.user;
            await displaySavedJobs();
        }

        alert(
            data.session
                ? "Registration successful! Welcome to CareerConnect."
                : "Registration successful! Please verify your email, then login."
        );

        registerForm.reset();
        registerModal.style.display = "none";
    });
}


// =====================================
// LOGIN FORM
// =====================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        const { data, error } = await db.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) {
            alert(error.message);
            return;
        }

        currentUser = data.user;

        const profileCreated =
            await createUserProfile(data.user);

        if (!profileCreated) return;

        alert("Welcome to CareerConnect!");

        loginForm.reset();
        loginModal.style.display = "none";

        await displaySavedJobs();
        await updateSaveButtons();
    });
}


// =====================================
// LOGOUT FUNCTION
// =====================================

async function logoutUser() {
    const { error } = await db.auth.signOut();

    if (error) {
        alert(error.message);
        return;
    }

    currentUser = null;

    alert("Logged out successfully!");

    await displaySavedJobs();
    await updateSaveButtons();
}


// If a logout button exists in HTML
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", logoutUser);
}


// =====================================
// APPLY FOR JOB MODAL
// =====================================

const applyModal = document.getElementById("applyModal");
const closeApply = document.getElementById("closeApply");

const applyButtons = document.querySelectorAll(".apply-btn");
const jobTitle = document.getElementById("jobTitle");

applyButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        if (jobTitle) {
            jobTitle.value = button.dataset.job;
        }

        applyModal.style.display = "flex";
    });
});

if (closeApply && applyModal) {
    closeApply.addEventListener("click", function () {
        applyModal.style.display = "none";
    });
}


// =====================================
// APPLICATION FORM - SUPABASE
// =====================================

const applyForm = document.getElementById("applyForm");

if (applyForm) {
    applyForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const user = await getCurrentUser();

        if (!user) {
            alert("Please login before applying for a job.");
            applyModal.style.display = "none";
            loginModal.style.display = "flex";
            return;
        }

        const applicantName =
            document.getElementById("applicantName").value.trim();

        const applicantEmail =
            document.getElementById("applicantEmail").value.trim();

        const appliedJob = jobTitle.value;

        // Optional message field
        const messageField =
            document.getElementById("applicantMessage") ||
            document.getElementById("message");

        const message = messageField
            ? messageField.value.trim()
            : "";

        if (!applicantName || !applicantEmail || !appliedJob) {
            alert("Please fill all required application details.");
            return;
        }

        // Find job ID from existing database
        const { data: job, error: jobError } = await db
            .from("jobs")
            .select("id")
            .eq("title", appliedJob)
            .limit(1)
            .maybeSingle();

        if (jobError) {
            alert("Job lookup failed: " + jobError.message);
            return;
        }

        if (!job) {
            alert("This job is not available in the database yet.");
            return;
        }

        const { error } = await db
            .from("applications")
            .insert({
                user_id: user.id,
                job_id: job.id,
                applicant_name: applicantName,
                applicant_email: applicantEmail,
                message: message,
                status: "pending"
            });

        if (error) {
            alert("Application failed: " + error.message);
            return;
        }

        alert("Application submitted successfully!");

        applyForm.reset();
        applyModal.style.display = "none";
    });
}


// =====================================
// SAVE JOB BUTTONS
// =====================================

const saveButtons = document.querySelectorAll(".save-btn");

saveButtons.forEach(function (button) {
    button.addEventListener("click", async function () {
        const user = await getCurrentUser();

        if (!user) {
            alert("Please login to save jobs.");
            loginModal.style.display = "flex";
            return;
        }

        const jobCard = button.closest(".job-card");

        if (!jobCard) return;

        const jobName = jobCard.querySelector("h3").innerText.trim();

        // Find matching job in database
        const { data: job, error: jobError } = await db
            .from("jobs")
            .select("id")
            .eq("title", jobName)
            .limit(1)
            .maybeSingle();

        if (jobError) {
            alert(jobError.message);
            return;
        }

        if (!job) {
            alert("This job is not available in the database yet.");
            return;
        }

        const { data: existing, error: checkError } = await db
            .from("saved_jobs")
            .select("user_id")
            .eq("user_id", user.id)
            .eq("job_id", job.id)
            .maybeSingle();

        if (checkError) {
            alert(checkError.message);
            return;
        }

        if (existing) {
            const { error } = await db
                .from("saved_jobs")
                .delete()
                .eq("user_id", user.id)
                .eq("job_id", job.id);

            if (error) {
                alert(error.message);
                return;
            }
        } else {
            const { error } = await db
                .from("saved_jobs")
                .insert({
                    user_id: user.id,
                    job_id: job.id
                });

            if (error) {
                alert(error.message);
                return;
            }
        }

        await updateSaveButtons();
        await displaySavedJobs();
    });
});


// =====================================
// UPDATE SAVE BUTTONS
// =====================================

async function updateSaveButtons() {
    const user = await getCurrentUser();

    if (!user) {
        saveButtons.forEach(function (button) {
            button.classList.remove("saved");
            button.innerText = "♡ Save Job";
        });
        return;
    }

    const { data: saved, error } = await db
        .from("saved_jobs")
        .select("job_id")
        .eq("user_id", user.id);

    if (error) {
        console.error(error.message);
        return;
    }

    const savedIds = (saved || []).map(item => String(item.job_id));

    for (const button of saveButtons) {
        const card = button.closest(".job-card");
        if (!card) continue;

        const title = card.querySelector("h3").innerText.trim();

        const { data: job } = await db
            .from("jobs")
            .select("id")
            .eq("title", title)
            .limit(1)
            .maybeSingle();

        const isSaved = job && savedIds.includes(String(job.id));

        button.classList.toggle("saved", !!isSaved);
        button.innerText = isSaved ? "♥ Saved" : "♡ Save Job";
    }
}


// =====================================
// DISPLAY SAVED JOBS
// =====================================

const savedJobsGrid = document.getElementById("savedJobsGrid");
const emptySavedJobs = document.getElementById("emptySavedJobs");

async function displaySavedJobs() {
    if (!savedJobsGrid) return;

    savedJobsGrid.innerHTML = "";

    const user = await getCurrentUser();

    if (!user) {
        if (emptySavedJobs) {
            emptySavedJobs.style.display = "block";
            emptySavedJobs.innerText = "Please login to view saved jobs.";
        }
        return;
    }

    const { data: saved, error } = await db
        .from("saved_jobs")
        .select("job_id")
        .eq("user_id", user.id);

    if (error) {
        console.error(error.message);
        return;
    }

    if (!saved || saved.length === 0) {
        if (emptySavedJobs) {
            emptySavedJobs.style.display = "block";
            emptySavedJobs.innerText = "No saved jobs yet.";
        }
        return;
    }

    const jobIds = saved.map(item => item.job_id);

    const { data: jobs, error: jobsError } = await db
        .from("jobs")
        .select("*")
        .in("id", jobIds);

    if (jobsError) {
        console.error(jobsError.message);
        return;
    }

    if (!jobs || jobs.length === 0) {
        if (emptySavedJobs) {
            emptySavedJobs.style.display = "block";
            emptySavedJobs.innerText = "No saved jobs available.";
        }
        return;
    }

    if (emptySavedJobs) {
        emptySavedJobs.style.display = "none";
    }

    jobs.forEach(function (job) {
        const card = document.createElement("div");
        card.className = "job-card";

        const heading = document.createElement("h3");
        heading.innerText = job.title;

        const company = document.createElement("p");
        company.innerText = job.company || "";

        const location = document.createElement("p");
        location.innerText = job.location || "";

        const removeButton = document.createElement("button");
        removeButton.innerText = "♥ Remove Saved Job";

        removeButton.addEventListener("click", async function () {
            const { error } = await db
                .from("saved_jobs")
                .delete()
                .eq("user_id", user.id)
                .eq("job_id", job.id);

            if (error) {
                alert(error.message);
                return;
            }

            await displaySavedJobs();
            await updateSaveButtons();
        });

        card.appendChild(heading);
        card.appendChild(company);
        card.appendChild(location);
        card.appendChild(removeButton);

        savedJobsGrid.appendChild(card);
    });
}


// =====================================
// INITIALIZE AUTH SESSION
// =====================================

async function initializeCareerConnect() {
    const { data, error } = await db.auth.getSession();

    if (error) {
        console.error(error.message);
        return;
    }

    currentUser = data.session
        ? data.session.user
        : null;

    await displaySavedJobs();
    await updateSaveButtons();
}

initializeCareerConnect();


// =====================================
// AUTH STATE CHANGE
// =====================================

db.auth.onAuthStateChange(function (event, session) {
    currentUser = session ? session.user : null;

    if (event === "SIGNED_IN" || event === "SIGNED_OUT") {
        setTimeout(function () {
            displaySavedJobs();
            updateSaveButtons();
        }, 0);
    }
});

console.log("CareerConnect application initialized!");
