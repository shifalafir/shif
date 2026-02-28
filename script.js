const doctors = [
    {
        id: 1,
        name: "Dr. Mahbuba Islam",
        specialty: "Cardiologist- Cumilla Madical Collage",
        available: "10:20 AM - 12:30 PM",
        image: "https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=200&h=200",
        online: true,
        about: "Dr. Mahbuba Islam is an experienced Cardiologist with over 12 years of practice. She specializes in non-invasive cardiology and has been recognized for her exceptional patient care at Cumilla Medical College."
    },
    {
        id: 2,
        name: "Dr. Kawsar Ahmed",
        specialty: "Cardiologist- Cumilla Madical Collage",
        available: "10:20 AM - 12:30 PM",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200",
        online: true,
        about: "Dr. Kawsar Ahmed is the top most Cardiologist specialist in Cumilla Medical Collage Hospital At Cumilla. He achived several awards foe his wonderful confriution in his own field. He is avaliable for privet consulatation."
    },
    {
        id: 3,
        name: "Dr. Mahbuba Islam",
        specialty: "Cardiologist- Cumilla Madical Collage",
        available: "10:20 AM - 12:30 PM",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200&h=200",
        online: true,
        about: "An expert in cardiac health, Dr. Islam focuses on preventive measures and advanced diagnostic techniques to ensure the best outcomes for patients."
    },
    {
        id: 4,
        name: "Dr. Kawsar Ahmed",
        specialty: "Cardiologist- Cumilla Madical Collage",
        available: "10:20 AM - 12:30 PM",
        image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200&h=200",
        online: true,
        about: "Dedicated to heart health, Dr. Ahmed brings a wealth of knowledge in treating complex cardiovascular conditions with the latest medical advancements."
    }
];

const notifications = [
    {
        date: "Today - 20 Sep, 2020",
        items: [
            { type: "appointment", text: "Your have appointment with mahbuba isl am at 9:00 pm today", time: "Just Now", bg: "bg-blue-light" },
            { type: "profile", text: "Completed your profile to be better health consults. <a href='#' class='complete-profile-link'>Complete Profile</a>", time: "25 Minutes ago", bg: "bg-orange-light" },
            { type: "appointment", text: "Your have appointment with mahbuba isl am at 9:00 pm today", time: "Just Now", bg: "bg-purple-light" }
        ]
    },
    {
        date: "19 Sep, 2020",
        items: [
            { type: "appointment", text: "Your have appointment with mahbuba isl-am at 9:00 pm today", time: "Just Now", bg: "bg-blue-light" },
            { type: "profile", text: "Completed your profile to be better health consults. <a href='#' class='complete-profile-link'>Complete Profile</a>", time: "25 Minutes ago", bg: "bg-orange-light" },
            { type: "appointment", text: "Your have appointment with mahbuba islam at 9:00 pm today", time: "Just Now", bg: "bg-purple-light" }
        ]
    }
];

function navigateTo(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        // Update Bottom Nav Active State
        updateBottomNav(screenId);

        if (screenId === 'notifications-screen') {
            renderNotifications();
        }
        if (screenId === 'booking-screen') {
            renderCalendar();
            renderSlots();
        }
        if (screenId === 'payment-screen') {
            renderPaymentInfo();
        }
        if (screenId === 'chat-screen') {
            renderChatInfo();
        }
        if (screenId === 'video-call-screen') {
            renderVideoCallInfo();
        }
    }
}

function renderPaymentInfo() {
    const doc = doctors[1]; // Using Dr. Kawsar Ahmed
    const container = document.getElementById('payment-doctor-info');
    container.innerHTML = `
        <div class="doctor-img-container">
            <img src="${doc.image}" alt="${doc.name}">
            <div class="online-status"></div>
        </div>
        <div class="doctor-info" style="flex:1">
            <h4 class="doctor-name">${doc.name}</h4>
            <p class="doctor-specialty">${doc.specialty}</p>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:10px">
                <span class="availability-tag" style="background:#E0F2FE; color:var(--primary-color)">Got Appointment</span>
                <span class="fee-amount" style="font-size:16px; background:var(--primary-color); color:white; padding:4px 12px; border-radius:8px">$20</span>
            </div>
        </div>
    `;
}

function renderChatInfo() {
    const doc = doctors[1];
    document.getElementById('chat-doctor-img').src = doc.image;
    document.getElementById('chat-doctor-name').textContent = doc.name.split(' ')[0] + ' ' + doc.name.split(' ')[1];

    // Fill avatars in messages
    document.querySelectorAll('.msg-received .msg-avatar').forEach(img => img.src = doc.image);
    document.querySelectorAll('.typing-indicator .msg-avatar').forEach(img => img.src = doc.image);
}

function renderVideoCallInfo() {
    const doc = doctors[1];
    document.getElementById('video-doctor-img').src = doc.image;
}

function updateBottomNav(screenId) {
    const items = document.querySelectorAll('.nav-item');
    items.forEach(item => item.classList.remove('active'));

    if (screenId === 'doctors-screen' || screenId === 'categories-screen') items[0]?.classList.add('active');
    if (screenId === 'notifications-screen') items[2]?.classList.add('active');
}

function renderDoctors(doctorsToRender) {
    const list = document.getElementById('doctors-list');
    list.innerHTML = doctorsToRender.map(doc => `
        <div class="doctor-card" onclick="openDoctorDetail(${doc.id})">
            <div class="doctor-img-container">
                <img src="${doc.image}" alt="${doc.name}">
                ${doc.online ? '<div class="online-status"></div>' : ''}
            </div>
            <div class="doctor-info">
                <h4 class="doctor-name">${doc.name}</h4>
                <p class="doctor-specialty">${doc.specialty}</p>
                <span class="availability-tag">${doc.available}</span>
            </div>
            <button class="add-btn" onclick="event.stopPropagation(); navigateTo('booking-screen')">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="3" fill="none"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </button>
        </div>
    `).join('');
}

function openDoctorDetail(id) {
    const doc = doctors.find(d => d.id === id);
    if (doc) {
        document.getElementById('detail-img').src = doc.image;
        document.getElementById('detail-name').textContent = doc.name;
        document.getElementById('detail-specialty').textContent = doc.specialty;
        document.getElementById('detail-about').textContent = doc.about;
        navigateTo('doctor-detail-screen');
    }
}

function renderNotifications() {
    const list = document.getElementById('notifications-list');
    list.innerHTML = notifications.map(group => `
        <h4 class="notification-date">${group.date}</h4>
        ${group.items.map(item => `
            <div class="notification-card">
                <div class="notif-icon-wrapper ${item.bg}">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                </div>
                <div class="notif-content">
                    <h5>${item.text}</h5>
                    <span class="notif-time">${item.time}</span>
                </div>
            </div>
        `).join('')}
    `).join('');
}

function renderCalendar() {
    const calendar = document.getElementById('calendar-days');
    const days = [
        { name: "Mon", num: "10" },
        { name: "Tue", num: "11" },
        { name: "Wed", num: "12" },
        { name: "Thu", num: "13" },
        { name: "Fri", num: "14", active: true },
        { name: "Sat", num: "15" }
    ];
    calendar.innerHTML = days.map(day => `
        <div class="calendar-day ${day.active ? 'active' : ''}">
            <span class="day-name">${day.name}</span>
            <span class="day-number">${day.num}</span>
        </div>
    `).join('');
}

function renderSlots() {
    const morning = ["10:30 am", "11:00 am", "11:30 am"];
    const afternoon = ["02:30 pm", "03:00 pm", "03:30 pm", "04:00 pm", "04:30 pm", "05:00 pm"];

    document.getElementById('morning-slots').innerHTML = morning.map(t => `
        <div class="slot-chip ${t === '10:30 am' ? 'active' : ''}">${t}</div>
    `).join('');

    document.getElementById('afternoon-slots').innerHTML = afternoon.map(t => `
        <div class="slot-chip ${t === '03:30 pm' ? 'active' : ''}">${t}</div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    // Initial render
    renderDoctors(doctors);

    // Splash screen timeout
    setTimeout(() => {
        navigateTo('signin-screen');
    }, 2500);

    // Form handlers
    document.getElementById('signin-form').addEventListener('submit', (e) => {
        e.preventDefault();
        navigateTo('categories-screen');
    });

    document.getElementById('signup-form').addEventListener('submit', (e) => {
        e.preventDefault();
        navigateTo('signin-screen');
    });

    // Search functionality
    const searchInput = document.getElementById('doctor-search');
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = doctors.filter(doc =>
            doc.name.toLowerCase().includes(term) ||
            doc.specialty.toLowerCase().includes(term)
        );
        renderDoctors(filtered);
    });

    // Filter Modal Logic
    const filterBtn = document.querySelector('.filter-btn');
    const filterModal = document.getElementById('filter-modal');

    filterBtn.addEventListener('click', () => {
        filterModal.classList.add('active');
    });

    document.getElementById('apply-filters').addEventListener('click', () => {
        filterModal.classList.remove('active');
    });

    filterModal.addEventListener('click', (e) => {
        if (e.target === filterModal) filterModal.classList.remove('active');
    });

    // Password visibility toggle
    document.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.previousElementSibling;
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
        });
    });

    // Category selection
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            document.querySelectorAll('.category-card').forEach(c => c.style.borderColor = 'transparent');
            card.style.borderColor = 'var(--primary-color)';
        });
    });

    // Bottom nav activity and navigation
    document.querySelectorAll('.nav-item').forEach((item, index) => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            if (index === 0) navigateTo('doctors-screen');
            if (index === 2) navigateTo('notifications-screen');
        });
    });

    // Chip selection in modal
    document.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', () => {
            chip.parentElement.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
        });
    });
});
