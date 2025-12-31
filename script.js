const form = document.getElementById("jobForm");
const tableBody = document.querySelector("#jobTable tbody");
const searchInput = document.getElementById("searchInput");

// Load existing data from LocalStorage or empty array
let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

// Show stored jobs when page loads
window.onload = function () {
  displayJobs();
};

// Form submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const job = {
    company: document.getElementById("company").value,
    role: document.getElementById("role").value,
    platform: document.getElementById("platform").value,
    date: document.getElementById("date").value,
    status: document.getElementById("status").value
  };

  jobs.push(job);
  saveJobs();
  displayJobs();
  form.reset();
});

// Display jobs in table
function displayJobs() {
  tableBody.innerHTML = "";

  const searchText = searchInput.value.toLowerCase();

  jobs.forEach((job, index) => {
    if (job.company.toLowerCase().includes(searchText)) {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${job.company}</td>
        <td>${job.role}</td>
        <td>${job.platform}</td>
        <td>${job.date}</td>
        <td>${job.status}</td>
        <td><button onclick="deleteJob(${index})">Delete</button></td>
      `;

      tableBody.appendChild(row);
    }
  });
}

// Delete job
function deleteJob(index) {
  jobs.splice(index, 1);
  saveJobs();
  displayJobs();
}

// Save to LocalStorage
function saveJobs() {
  localStorage.setItem("jobs", JSON.stringify(jobs));
}
searchInput.addEventListener("input", displayJobs);
