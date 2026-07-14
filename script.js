// Local client state store for CRUD operational data tracking
let announcements = [
    { id: 1, title: "General Assembly Meeting", desc: "All students are required to attend the institutional assembly this Friday at the main graduation hall." },
    { id: 2, title: "Sports Registration Window Open", desc: "Register your teams with the Sports Secretary for the upcoming inter-departmental soccer league tournament." }
];

// Purposes for the dynamic banner
const purposes = [
    "coordinating student activities, events, and announcements.",
    "managing leadership information and student services.",
    "bridging communication between students and the administration."
];

let purposeIndex = 0;
const purposeElement = document.getElementById("hero-purpose");

// Function to update the purpose with a fade-in/fade-out effect
function updatePurpose() {
    if (!purposeElement) return; // Safely exit if the element is not present in the HTML
    
    purposeElement.style.opacity = 0; // Fade out
    setTimeout(() => {
        purposeIndex = (purposeIndex + 1) % purposes.length; // Calculate the next index
        purposeElement.innerText = purposes[purposeIndex]; // Update the text
        purposeElement.style.opacity = 1; // Fade in
    }, 500); // 0.5-second fade-out duration
}

// Only execute the slider interval if the element exists
if (purposeElement) {
    updatePurpose(); // Run immediately on page load
    setInterval(updatePurpose, 5000); // Repeat every 5 seconds
}

// Reference Points for DOM Elements
const form = document.getElementById('announcement-form');
const titleInput = document.getElementById('announcement-title');
const descInput = document.getElementById('announcement-desc');
const idInput = document.getElementById('announcement-id');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const listContainer = document.getElementById('announcements-list');

// --- READ Action Object ---
function displayAnnouncements() {
    listContainer.innerHTML = '';
    
    if (announcements.length === 0) {
        listContainer.innerHTML = '<p style="color: #64748b; font-style: italic;">No active alerts or announcements posted.</p>';
        return;
    }

    announcements.forEach(item => {
        const div = document.createElement('div');
        div.className = 'announcement-item';
        div.innerHTML = `
            <h4>${item.title}</h4>
            <p>${item.desc}</p>
            <div style="margin-top: 12px; display: flex; flex-wrap: wrap; gap: 8px;">
                <button class="btn-edit" onclick="editAnnouncement(${item.id})">Modify</button>
                <button class="btn-delete" onclick="deleteAnnouncement(${item.id})">Remove</button>
            </div>
        `;
        listContainer.appendChild(div);
    });
}

// --- CREATE & UPDATE Action Form Interceptor ---
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const title = titleInput.value.trim();
    const desc = descInput.value.trim();
    const currentId = idInput.value;

    if (currentId) {
        // UPDATE Context processing path
        announcements = announcements.map(item => {
            if (item.id === parseInt(currentId)) {
                return { ...item, title, desc };
            }
            return item;
        });
        resetForm();
    } else {
        // CREATE Context processing path
        const newAnnouncement = {
            id: Date.now(),
            title: title,
            desc: desc
        };
        announcements.push(newAnnouncement);
    }

    form.reset();
    displayAnnouncements();
});

// --- FETCH into input fields for UPDATE operational stage ---
window.editAnnouncement = function(id) {
    const itemToEdit = announcements.find(item => item.id === id);
    if (itemToEdit) {
        idInput.value = itemToEdit.id;
        titleInput.value = itemToEdit.title;
        descInput.value = itemToEdit.desc;
        
        submitBtn.textContent = 'Save Changes';
        cancelBtn.classList.remove('hidden');
        form.scrollIntoView({ behavior: 'smooth' });
    }
};

// --- DELETE Action flow logic block ---
window.deleteAnnouncement = function(id) {
    if (confirm("Are you sure you want to permanently clear this announcement notice?")) {
        announcements = announcements.filter(item => item.id !== id);
        displayAnnouncements();
        if (idInput.value === id.toString()) {
            resetForm();
        }
    }
};

if (cancelBtn) {
    cancelBtn.addEventListener('click', resetForm);
}

function resetForm() {
    form.reset();
    idInput.value = '';
    submitBtn.textContent = 'Publish Notice';
    cancelBtn.classList.add('hidden');
}

// Global execution wrapper entry invocation
displayAnnouncements();

// --- Responsive Left Sidebar Hamburger Controller ---
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const navBar = document.getElementById('nav-bar');
    const navLinks = document.querySelectorAll('.nav-bar a');

    if (menuToggle && navBar) {
        // Toggle active classes on click
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevents immediate close from the document-level listener
            menuToggle.classList.toggle('active');
            navBar.classList.toggle('active');
        });

        // Close sidebar menu automatically after clicking any link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navBar.classList.remove('active');
            });
        });

        // Close sidebar menu automatically when clicking outside of the menu or toggle button
        document.addEventListener('click', (e) => {
            if (!navBar.contains(e.target) && !menuToggle.contains(e.target)) {
                menuToggle.classList.remove('active');
                navBar.classList.remove('active');
            }
        });
    }
});