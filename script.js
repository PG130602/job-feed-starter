const aliases = {
    "bangalore": "Bengaluru",
    "gurgaon": "Gurugram",
    "delhi": "New Delhi",
    "navi mumbai": "Mumbai"
};

function normalizeCity(city) {
    let name = city.trim().toLowerCase();

    if (aliases[name]) {
        return aliases[name];
    }

    return name.charAt(0).toUpperCase() + name.slice(1);
}

function minYears(exp) {
    exp = exp.toLowerCase();

    if (exp.includes("fresher") || exp.includes("intern")) {
        return 0;
    }

    let nums = exp.match(/\d+/g);

    if (nums) {
        return Number(nums[0]);
    }

    return null;
}

function isFresher(job) {
    let years = minYears(job.experience);

    if (years !== null && years <= 1) {
        return true;
    }

    return false;
}

function removeDuplicates(jobs) {
    let unique = [];
    let seen = new Set();

    for (let job of jobs) {
        let key = job.company.toLowerCase() + job.title.toLowerCase() + normalizeCity(job.city).toLowerCase();

        if (!seen.has(key)) {
            seen.add(key);
            unique.push(job);
        }
    }

    return unique;
}

function prepareJobs(jobs) {
    let result = removeDuplicates(jobs);

    result = result.filter(job => isFresher(job));

    for (let job of result) {
        job.city = normalizeCity(job.city);
    }

    result.sort((a, b) => b.posted_on.localeCompare(a.posted_on));

    return result;
}

let searchInput = document.getElementById("search");
let citySelect = document.getElementById("city");
let jobContainer = document.getElementById("jobs");
let statusText = document.getElementById("status");
let count = document.getElementById("count");

let allJobs = [];

function loadCities() {
    let cities = [];

    for (let job of allJobs) {
        if (!cities.includes(job.city)) {
            cities.push(job.city);
        }
    }

    cities.sort();

    for (let city of cities) {
        citySelect.innerHTML += `<option value="${city}">${city}</option>`;
    }
}

function showJobs() {
    let search = searchInput.value.toLowerCase();
    let city = citySelect.value;

    let filtered = allJobs.filter(job => {
        let titleMatch = job.title.toLowerCase().includes(search);
        let cityMatch = city === "" || job.city === city;

        return titleMatch && cityMatch;
    });

    jobContainer.innerHTML = "";

    if (filtered.length === 0) {
        statusText.textContent = "No jobs found. Try another search.";
        count.textContent = "0 jobs found";
        return;
    }

    statusText.textContent = "";

    for (let job of filtered) {
        jobContainer.innerHTML += `
            <div class="job-card">
                <h2>${job.title}</h2>
                <p>${job.company} | ${job.city}</p>
                <p>${job.experience}</p>
                <p>Posted on: ${job.posted_on}</p>
                <a href="${job.url}" target="_blank" rel="noopener noreferrer">View Job</a>
            </div>
        `;
    }

    count.textContent = filtered.length + " fresher jobs found";
}

async function loadJobs() {
    try {
        statusText.textContent = "Loading jobs...";

        let response = await fetch("./data/jobs.json");

        let data = await response.json();

        allJobs = prepareJobs(data);

        loadCities();
        showJobs();

    } catch (error) {
        console.log(error);
        statusText.textContent = "Something went wrong while loading jobs.";
    }
}

searchInput.addEventListener("input", showJobs);
citySelect.addEventListener("change", showJobs);

loadJobs();