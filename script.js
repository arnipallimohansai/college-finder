// Sample college data
const colleges = [
  {
    name: "Indian Institute of Technology Delhi",
    location: "New Delhi",
    cutoff: 95,
    department: "Computer Science",
    type: "Government",
    established: 1961
  },
  {
    name: "Indian Institute of Technology Bombay",
    location: "Mumbai",
    cutoff: 96,
    department: "Computer Science",
    type: "Government",
    established: 1958
  },
  {
    name: "National Institute of Technology Trichy",
    location: "Tiruchirappalli",
    cutoff: 92,
    department: "Mechanical",
    type: "Government",
    established: 1964
  },
  {
    name: "Birla Institute of Technology and Science",
    location: "Pilani",
    cutoff: 85,
    department: "Electronics",
    type: "Private",
    established: 1964
  },
  {
    name: "Vellore Institute of Technology",
    location: "Vellore",
    cutoff: 75,
    department: "Computer Science",
    type: "Private",
    established: 1984
  },
  {
    name: "Delhi Technological University",
    location: "New Delhi",
    cutoff: 88,
    department: "Civil",
    type: "Government",
    established: 1941
  },
  {
    name: "Manipal Institute of Technology",
    location: "Manipal",
    cutoff: 70,
    department: "Mechanical",
    type: "Private",
    established: 1957
  },
  {
    name: "Indian Institute of Technology Madras",
    location: "Chennai",
    cutoff: 94,
    department: "Electronics",
    type: "Government",
    established: 1959
  },
  {
    name: "Jadavpur University",
    location: "Kolkata",
    cutoff: 82,
    department: "Civil",
    type: "Government",
    established: 1955
  },
  {
    name: "SRM Institute of Science and Technology",
    location: "Chennai",
    cutoff: 65,
    department: "Computer Science",
    type: "Private",
    established: 1985
  }
];

// Get DOM elements
const locationInput = document.getElementById('location');
const cutoffInput = document.getElementById('cutoff');
const departmentSelect = document.getElementById('department');
const searchBtn = document.getElementById('searchBtn');
const resetBtn = document.getElementById('resetBtn');
const resultsList = document.getElementById('resultsList');

// Display results function
function displayResults(results) {
  if (results.length === 0) {
    resultsList.innerHTML = `
      <div class="no-results">
        <h3>No colleges found</h3>
        <p>Try adjusting your search criteria to find more results.</p>
      </div>
    `;
    return;
  }

  resultsList.innerHTML = results.map(college => `
    <div class="college-card">
      <h3>${college.name}</h3>
      <div class="college-info">
        <div class="info-item">
          <span class="info-label">Location:</span>
          <span class="info-value">${college.location}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Cutoff:</span>
          <span class="info-value">${college.cutoff}%</span>
        </div>
        <div class="info-item">
          <span class="info-label">Department:</span>
          <span class="info-value">${college.department}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Type:</span>
          <span class="info-value">${college.type}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Established:</span>
          <span class="info-value">${college.established}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// Search function
function searchColleges() {
  const location = locationInput.value.toLowerCase().trim();
  const cutoff = parseFloat(cutoffInput.value) || 0;
  const department = departmentSelect.value;

  const filteredColleges = colleges.filter(college => {
    const locationMatch = !location || 
      college.location.toLowerCase().includes(location) ||
      college.name.toLowerCase().includes(location);
    
    const cutoffMatch = college.cutoff >= cutoff;
    
    const departmentMatch = !department || college.department === department;

    return locationMatch && cutoffMatch && departmentMatch;
  });

  // Sort by cutoff score (highest first)
  filteredColleges.sort((a, b) => b.cutoff - a.cutoff);

  displayResults(filteredColleges);
}

// Reset function
function resetSearch() {
  locationInput.value = '';
  cutoffInput.value = '';
  departmentSelect.value = '';
  displayResults(colleges.sort((a, b) => b.cutoff - a.cutoff));
}

// Event listeners
searchBtn.addEventListener('click', searchColleges);
resetBtn.addEventListener('click', resetSearch);

// Search on Enter key
[locationInput, cutoffInput, departmentSelect].forEach(input => {
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      searchColleges();
    }
  });
});

// Initialize with all colleges when page loads
displayResults(colleges.sort((a, b) => b.cutoff - a.cutoff));