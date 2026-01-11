// Load data from localStorage on page load
document.addEventListener('DOMContentLoaded', () => {
    loadRegistrations();
    loadJobs();
    loadTrackings();
    updateStats();
});

// Student Registration
document.getElementById('registration-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const course = document.getElementById('course').value;
    
    const registrations = JSON.parse(localStorage.getItem('registrations')) || [];
    registrations.push({ name, email, course });
    localStorage.setItem('registrations', JSON.stringify(registrations));
    
    loadRegistrations();
    updateStats();
    e.target.reset();
});

function loadRegistrations() {
    const list = document.getElementById('registration-list');
    list.innerHTML = '';
    const registrations = JSON.parse(localStorage.getItem('registrations')) || [];
    registrations.forEach(reg => {
        const item = document.createElement('div');
        item.className = 'item';
        item.innerHTML = `<strong>${reg.name}</strong> - ${reg.email} (${reg.course})`;
        list.appendChild(item);
    });
}

// Job Postings
document.getElementById('job-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('job-title').value;
    const company = document.getElementById('company').value;
    const description = document.getElementById('description').value;
    
    const jobs = JSON.parse(localStorage.getItem('jobs')) || [];
    jobs.push({ title, company, description });
    localStorage.setItem('jobs', JSON.stringify(jobs));
    
    loadJobs();
    updateStats();
    e.target.reset();
});

function loadJobs() {
    const list = document.getElementById('job-list');
    list.innerHTML = '';
    const jobs = JSON.parse(localStorage.getItem('jobs')) || [];
    jobs.forEach(job => {
        const item = document.createElement('div');
        item.className = 'item';
        item.innerHTML = `<strong>${job.title}</strong> at ${job.company}<br>${job.description}`;
        list.appendChild(item);
    });
}

// Placement Tracking
document.getElementById('tracking-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const studentName = document.getElementById('student-name').value;
    const jobApplied = document.getElementById('job-applied').value;
    const status = document.getElementById('status').value;
    
    const trackings = JSON.parse(localStorage.getItem('trackings')) || [];
    trackings.push({ studentName, jobApplied, status });
    localStorage.setItem('trackings', JSON.stringify(trackings));
    
    loadTrackings();
    updateStats();
    e.target.reset();
});

function loadTrackings() {
    const list = document.getElementById('tracking-list');
    list.innerHTML = '';
    const trackings = JSON.parse(localStorage.getItem('trackings')) || [];
    trackings.forEach(track => {
        const item = document.createElement('div');
        item.className = 'item';
        item.innerHTML = `<strong>${track.studentName}</strong> applied for ${track.jobApplied} - Status: ${track.status}`;
        list.appendChild(item);
    });
}

// Update Stats (Simulates real-time tracking)
function updateStats() {
    const students = JSON.parse(localStorage.getItem('registrations')) || [];
    const jobs = JSON.parse(localStorage.getItem('jobs')) || [];
    const trackings = JSON.parse(localStorage.getItem('trackings')) || [];
    
    document.getElementById('students').textContent = students.length;
    document.getElementById('jobs-count').textContent = jobs.length;
    document.getElementById('placements').textContent = trackings.filter(t => t.status === 'Placed').length;
}