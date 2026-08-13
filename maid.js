// High-End Enterprise Maid Database & State Management
let maidsDatabase = [
    {
        id: 1, name: "Sunita Devi", category: "Cooking", location: "Mumbai", type: "Full-time", 
        salary: 22000, experience: "6 Years", rating: 4.9, reviewsCount: 42, verified: true,
        img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&auto=format&fit=crop",
        bio: "Specialist in North & South Indian vegetarian & non-vegetarian cuisines. Highly punctual with impeccable hygiene standards."
    },
    {
        id: 2, name: "Kamla Sharma", category: "Cleaning", location: "Delhi", type: "Part-time", 
        salary: 14000, experience: "4 Years", rating: 4.7, reviewsCount: 38, verified: true,
        img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop",
        bio: "Expert deep cleaning, carpet sanitation, kitchen degreasing, and wardrobe organization."
    },
    {
        id: 3, name: "Mary Joseph", category: "Baby Care", location: "Bangalore", type: "Full-time", 
        salary: 26000, experience: "8 Years", rating: 5.0, reviewsCount: 61, verified: true,
        img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&auto=format&fit=crop",
        bio: "Certified newborn nanny and toddler caretaker with first-aid certification and background clearance."
    },
    {
        id: 4, name: "Geeta Patil", category: "Elder Care", location: "Hyderabad", type: "Full-time", 
        salary: 24000, experience: "5 Years", rating: 4.8, reviewsCount: 29, verified: true,
        img: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=600&auto=format&fit=crop",
        bio: "Compassionate bedside assistant and elder care companion experienced in medication schedules and mobility aid."
    },
    {
        id: 5, name: "Pooja Verma", category: "Cleaning", location: "Mumbai", type: "Part-time", 
        salary: 12000, experience: "3 Years", rating: 4.6, reviewsCount: 19, verified: true,
        img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop",
        bio: "Reliable daily house cleaning, utensil washing, and floor scrubbing professional."
    }
];

let pendingApprovalsList = [
    { id: 101, name: "Anjali Mehta", category: "Cooking", location: "Pune", salary: 18000, experience: "3 Years", img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&auto=format&fit=crop" }
];

let registeredUsers = [
    { id: 1, name: "Rahul Sharma", email: "rahul@domain.com", joined: "2026-03-01" },
    { id: 2, name: "Priya Nair", email: "priya@domain.com", joined: "2026-03-10" }
];

let wishlist = [];
let bookingsRoster = [];

// Navigation Engine
function switchView(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    
    document.getElementById('view-' + viewId).classList.add('active');
    event && event.target && event.target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (viewId === 'maids') renderMaidsDirectory();
    if (viewId === 'wishlist') renderWishlistUI();
    if (viewId === 'bookings') renderBookingsUI();
    if (viewId === 'admin') updateAdminDashboardStats();
}

function toggleAuth(mode) {
    if (mode === 'register') {
        document.getElementById('loginFormCard').style.display = 'none';
        document.getElementById('registerFormCard').style.display = 'block';
    } else {
        document.getElementById('registerFormCard').style.display = 'none';
        document.getElementById('loginFormCard').style.display = 'block';
    }
}

// Render Featured Maids on Home
function renderFeaturedMaids() {
    const grid = document.getElementById('featuredMaidsGrid');
    if (!grid) return;
    const topMaids = maidsDatabase.slice(0, 3);
    grid.innerHTML = topMaids.map(m => createMaidCardHTML(m)).join('');
}

function createMaidCardHTML(m) {
    const isFav = wishlist.some(item => item.id === m.id);
    return `
        <div class="maid-card">
            <img class="maid-img" src="${m.img}" alt="${m.name}">
            <div class="maid-body">
                <div class="maid-header">
                    <span class="maid-name">${m.name} ${m.verified ? '✅' : ''}</span>
                    <span class="maid-rating">⭐ ${m.rating} (${m.reviewsCount})</span>
                </div>
                <div class="maid-meta">📍 ${m.location} • ${m.category}</div>
                <div class="maid-specs">
                    <span>💼 ${m.experience} exp</span>
                    <span>🕒 ${m.type}</span>
                </div>
                <div class="maid-footer">
                    <div class="price">₹${m.salary.toLocaleString()} <span style="font-size:12px; color:var(--text-muted)">/mo</span></div>
                    <div style="display:flex; gap:8px;">
                        <button class="btn-details" onclick="toggleWishlist(${m.id})" title="Save">${isFav ? '❤️' : '🤍'}</button>
                        <button class="btn-details" onclick="openMaidModal(${m.id})">View Profile</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Render Complete Maid Directory with Filters
function renderMaidsDirectory(list = maidsDatabase) {
    const grid = document.getElementById('fullMaidsGrid');
    if (!grid) return;
    if (list.length === 0) {
        grid.innerHTML = `<div style="color:var(--text-muted); grid-column: 1/-1; text-align:center; padding:40px;">No maids found matching your criteria.</div>`;
        return;
    }
    grid.innerHTML = list.map(m => createMaidCardHTML(m)).join('');
}

function applyFilters() {
    const keyword = document.getElementById('filterKeyword').value.toLowerCase();
    const category = document.getElementById('filterCategory').value;
    const location = document.getElementById('filterLocation').value;
    const type = document.getElementById('filterType').value;

    const filtered = maidsDatabase.filter(m => {
        const matchesKeyword = m.name.toLowerCase().includes(keyword) || m.category.toLowerCase().includes(keyword) || m.bio.toLowerCase().includes(keyword);
        const matchesCategory = category === "" || m.category === category;
        const matchesLocation = location === "" || m.location === location;
        const matchesType = type === "" || m.type === type;
        return matchesKeyword && matchesCategory && matchesLocation && matchesType;
    });

    renderMaidsDirectory(filtered);
}

function filterByCategory(categoryName) {
    switchView('maids');
    document.getElementById('filterCategory').value = categoryName;
    applyFilters();
}

// Modal, Calculator & Booking Engine
function openMaidModal(id) {
    const m = maidsDatabase.find(item => item.id === id);

    document.getElementById('modalContent').innerHTML = `
        <div style="display: flex; gap: 20px; align-items: center; margin-bottom: 20px;">
            <img src="${m.img}" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 2px solid var(--primary);">
            <div>
                <h2>${m.name} ${m.verified ? '✅' : ''}</h2>
                <p style="color: var(--text-muted); font-size: 14px;">📍 ${m.location} • Specialization: ${m.category}</p>
                <p style="color: var(--primary); font-weight: 600; margin-top: 4px;">⭐ ${m.rating} / 5.0 (${m.reviewsCount} verified reviews)</p>
            </div>
        </div>

        <p style="font-size: 14px; margin-bottom: 15px; background: var(--bg-light); padding: 15px; border-radius: 12px; border:1px solid var(--border);">
            <strong>Professional Bio:</strong> ${m.bio}
        </p>

        <!-- DYNAMIC SALARY & SERVICE COST CALCULATOR -->
        <div style="background: rgba(242,124,56,0.05); padding: 20px; border-radius: 16px; border: 1px solid rgba(242,124,56,0.2); margin-bottom: 20px;">
            <h4 style="margin-bottom: 10px; color: var(--primary);">🧮 Interactive Service Cost Calculator</h4>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 10px;">
                <div>
                    <label style="font-size:12px; color:var(--text-muted);">Working Hours / Day</label>
                    <input type="number" id="calcHours" class="form-control" value="8" min="1" max="14" oninput="calculateEstimate(${m.salary})" style="padding:8px;">
                </div>
                <div>
                    <label style="font-size:12px; color:var(--text-muted);">Contract Duration (Months)</label>
                    <input type="number" id="calcMonths" class="form-control" value="1" min="1" max="12" oninput="calculateEstimate(${m.salary})" style="padding:8px;">
                </div>
            </div>
            <p style="font-size: 16px; font-weight: 700;">Estimated Service Total: <span id="estimatedCostDisplay" style="color: var(--primary);">₹${m.salary.toLocaleString()}</span></p>
        </div>

        <!-- BOOKING FORM -->
        <h3 style="margin-bottom: 12px; font-size: 18px;">📅 Schedule & Book Maid</h3>
        <form onsubmit="event.preventDefault(); submitBooking(${m.id}, '${m.name}')">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                <div class="form-group"><label>Start Date</label><input type="date" id="bookDate" class="form-control" required></div>
                <div class="form-group"><label>Service Shift</label>
                    <select id="bookShift" class="form-control">
                        <option value="Morning (8 AM - 12 PM)">Morning Shift</option>
                        <option value="Evening (4 PM - 8 PM)">Evening Shift</option>
                        <option value="Full Day Live-in">Full Day Live-in</option>
                    </select>
                </div>
            </div>
            <button type="submit" class="btn-submit">Proceed to Payment & Secure Booking</button>
        </form>
    `;
    document.getElementById('maidModal').style.display = 'flex';
    calculateEstimate(m.salary);
}

function calculateEstimate(baseSalary) {
    const hrs = parseInt(document.getElementById('calcHours').value) || 8;
    const months = parseInt(document.getElementById('calcMonths').value) || 1;
    const total = Math.round((baseSalary * (hrs / 8)) * months);
    const display = document.getElementById('estimatedCostDisplay');
    if (display) display.innerText = `₹${total.toLocaleString()}`;
}

function closeModal() {
    document.getElementById('maidModal').style.display = 'none';
}

function toggleWishlist(id) {
    const m = maidsDatabase.find(item => item.id === id);
    const idx = wishlist.findIndex(item => item.id === id);
    if(idx > -1) {
        wishlist.splice(idx, 1);
        alert("Removed from Wishlist.");
    } else {
        wishlist.push(m);
        alert("Added maid to saved Wishlist ❤️");
    }
    document.getElementById('wishlistCount').innerText = wishlist.length;
    renderFeaturedMaids();
    if(document.getElementById('view-maids').classList.contains('active')) applyFilters();
    if(document.getElementById('view-wishlist').classList.contains('active')) renderWishlistUI();
}

function renderWishlistUI() {
    const grid = document.getElementById('wishlistGrid');
    if(wishlist.length === 0) {
        grid.innerHTML = `<div style="color:var(--text-muted); text-align:center; grid-column:1/-1; padding:40px;">No favorite profiles shortlisted yet.</div>`;
        return;
    }
    grid.innerHTML = wishlist.map(m => createMaidCardHTML(m)).join('');
}

// Booking & Payment Simulation
function submitBooking(maidId, maidName) {
    const date = document.getElementById('bookDate').value;
    const shift = document.getElementById('bookShift').value;
    const total = document.getElementById('estimatedCostDisplay').innerText;

    const confirmPay = confirm(`Simulate Secure Payment Gateway:\n\nBooking Maid: ${maidName}\nDate: ${date}\nShift: ${shift}\nTotal Amount: ${total}\n\nClick OK to authorize secure token payment.`);
    
    if (confirmPay) {
        const bookingRecord = {
            id: 'BK-' + Math.floor(1000 + Math.random() * 9000),
            maidName: maidName,
            date: date,
            shift: shift,
            total: total,
            status: 'Confirmed & Assigned'
        };
        bookingsRoster.push(bookingRecord);
        alert("Payment Successful! Booking confirmed. Maid details and supervisor contact dispatched.");
        closeModal();
        switchView('bookings');
    }
}

function renderBookingsUI() {
    const container = document.getElementById('bookingsListContainer');
    if(bookingsRoster.length === 0) {
        container.innerHTML = `<div class="info-card">No active or past bookings recorded. Book a maid to start your roster.</div>`;
        return;
    }
    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Booking ID</th>
                    <th>Maid Name</th>
                    <th>Start Date</th>
                    <th>Shift</th>
                    <th>Total Cost</th>
                    <th>Status</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                ${bookingsRoster.map(b => `
                    <tr>
                        <td><strong>${b.id}</strong></td>
                        <td>${b.maidName}</td>
                        <td>${b.date}</td>
                        <td>${b.shift}</td>
                        <td style="color:var(--primary); font-weight:600;">${b.total}</td>
                        <td><span style="color:#2ecc71;">● ${b.status}</span></td>
                        <td><button class="btn-details" style="border-color:#e74c3c; color:#e74c3c; padding:4px 10px; font-size:12px;" onclick="cancelBooking('${b.id}')">Cancel</button></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function cancelBooking(id) {
    if(confirm("Are you sure you want to cancel this booking and initiate a refund?")) {
        bookingsRoster = bookingsRoster.filter(b => b.id !== id);
        renderBookingsUI();
        alert("Booking cancelled successfully. Refund initiated.");
    }
}

// Authentication Simulators (Sign In & Register)
function simulateLogin() {
    const email = document.getElementById('loginEmailInput').value;
    alert(`Signed in successfully as ${email}!`);
    document.getElementById('authNavBtn').innerText = "My Account";
    switchView('home');
}

function simulateRegister() {
    const name = document.getElementById('regNameInput').value;
    const email = document.getElementById('regEmailInput').value;
    registeredUsers.push({ id: registeredUsers.length + 1, name: name, email: email, joined: "2026-08-13" });
    alert("Account registered successfully! Welcome to HomeMaster.");
    document.getElementById('authNavBtn').innerText = "My Account";
    switchView('home');
}

// Admin Panel Engine
function verifyAdmin() {
    const u = document.getElementById('adminUser').value;
    const p = document.getElementById('adminPass').value;
    if(u === 'admin' && p === 'admin123') {
        document.getElementById('adminLoginGate').style.display = 'none';
        document.getElementById('adminDashboardPanel').style.display = 'block';
        updateAdminDashboardStats();
        renderAdminMaidsTable();
        renderAdminBookingsTable();
        renderAdminUsersTable();
        renderAdminApprovalsTable();
    } else {
        alert("Invalid administrator credentials!");
    }
}

function adminLogout() {
    document.getElementById('adminDashboardPanel').style.display = 'none';
    document.getElementById('adminLoginGate').style.display = 'block';
}

function updateAdminDashboardStats() {
    document.getElementById('statTotalMaids').innerText = maidsDatabase.length;
    document.getElementById('statPendingApprovals').innerText = pendingApprovalsList.length;
    document.getElementById('statTotalBookings').innerText = bookingsRoster.length;
    document.getElementById('statTotalUsers').innerText = registeredUsers.length;
}

function switchAdminTab(tabName) {
    document.querySelectorAll('.admin-tab-content').forEach(c => c.style.display = 'none');
    document.querySelectorAll('#view-admin .btn-details').forEach(b => b.classList.remove('active'));

    if(tabName === 'maids') {
        document.getElementById('adminTabMaids').style.display = 'block';
        document.getElementById('tabBtnMaids').classList.add('active');
        renderAdminMaidsTable();
    } else if(tabName === 'requests') {
        document.getElementById('adminTabRequests').style.display = 'block';
        document.getElementById('tabBtnRequests').classList.add('active');
        renderAdminBookingsTable();
    } else if(tabName === 'users') {
        document.getElementById('adminTabUsers').style.display = 'block';
        document.getElementById('tabBtnUsers').classList.add('active');
        renderAdminUsersTable();
    } else if(tabName === 'approvals') {
        document.getElementById('adminTabApprovals').style.display = 'block';
        document.getElementById('tabBtnApprovals').classList.add('active');
        renderAdminApprovalsTable();
    } else if(tabName === 'add') {
        document.getElementById('adminTabAdd').style.display = 'block';
        document.getElementById('tabBtnAdd').classList.add('active');
    }
}

// Admin: View & Manage Maids (Edit / Delete)
function renderAdminMaidsTable() {
    const container = document.getElementById('adminMaidsTableContainer');
    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Location</th>
                    <th>Salary</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${maidsDatabase.map(m => `
                    <tr>
                        <td>#${m.id}</td>
                        <td><strong>${m.name}</strong></td>
                        <td>${m.category}</td>
                        <td>${m.location}</td>
                        <td>₹${m.salary.toLocaleString()}</td>
                        <td>
                            <button class="btn-details" style="padding:4px 10px; font-size:12px; margin-right:5px;" onclick="openEditMaidModal(${m.id})">Edit</button>
                            <button class="btn-details" style="border-color:#e74c3c; color:#e74c3c; padding:4px 10px; font-size:12px;" onclick="adminDeleteMaid(${m.id})">Delete</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function openEditMaidModal(id) {
    const m = maidsDatabase.find(item => item.id === id);
    document.getElementById('editMaidId').value = m.id;
    document.getElementById('editMaidName').value = m.name;
    document.getElementById('editMaidCategory').value = m.category;
    document.getElementById('editMaidLocation').value = m.location;
    document.getElementById('editMaidSalary').value = m.salary;
    document.getElementById('editMaidModal').style.display = 'flex';
}

function saveEditedMaid() {
    const id = parseInt(document.getElementById('editMaidId').value);
    const m = maidsDatabase.find(item => item.id === id);
    m.name = document.getElementById('editMaidName').value;
    m.category = document.getElementById('editMaidCategory').value;
    m.location = document.getElementById('editMaidLocation').value;
    m.salary = parseInt(document.getElementById('editMaidSalary').value);

    document.getElementById('editMaidModal').style.display = 'none';
    renderAdminMaidsTable();
    renderFeaturedMaids();
    alert("Maid profile updated successfully!");
}

function adminDeleteMaid(id) {
    if(confirm("Are you sure you want to remove this maid profile from the public directory?")) {
        maidsDatabase = maidsDatabase.filter(m => m.id !== id);
        renderAdminMaidsTable();
        renderFeaturedMaids();
        updateAdminDashboardStats();
        alert("Profile deleted.");
    }
}

// Admin: Hiring Requests & Booking Details
function renderAdminBookingsTable() {
    const container = document.getElementById('adminBookingsTableContainer');
    if(bookingsRoster.length === 0) {
        container.innerHTML = `<p style="color:var(--text-muted)">No active hiring requests or booking contracts logged.</p>`;
        return;
    }
    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Ref ID</th>
                    <th>Maid Assigned</th>
                    <th>Date</th>
                    <th>Shift</th>
                    <th>Total Cost</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                ${bookingsRoster.map(b => `
                    <tr>
                        <td><strong>${b.id}</strong></td>
                        <td>${b.maidName}</td>
                        <td>${b.date}</td>
                        <td>${b.shift}</td>
                        <td style="color:var(--primary);">${b.total}</td>
                        <td><span style="color:#2ecc71;">${b.status}</span></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Admin: Manage Users
function renderAdminUsersTable() {
    const container = document.getElementById('adminUsersTableContainer');
    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>User ID</th>
                    <th>Full Name</th>
                    <th>Email Address</th>
                    <th>Joined Date</th>
                </tr>
            </thead>
            <tbody>
                ${registeredUsers.map(u => `
                    <tr>
                        <td>#${u.id}</td>
                        <td><strong>${u.name}</strong></td>
                        <td>${u.email}</td>
                        <td>${u.joined}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Admin: Approve / Reject Maid Profiles
function renderAdminApprovalsTable() {
    const container = document.getElementById('adminApprovalsTableContainer');
    if(pendingApprovalsList.length === 0) {
        container.innerHTML = `<p style="color:var(--text-muted)">No pending applications for review.</p>`;
        return;
    }
    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Location</th>
                    <th>Salary</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${pendingApprovalsList.map(p => `
                    <tr>
                        <td><strong>${p.name}</strong></td>
                        <td>${p.category}</td>
                        <td>${p.location}</td>
                        <td>₹${p.salary.toLocaleString()}</td>
                        <td>
                            <button class="btn-details" style="border-color:#2ecc71; color:#2ecc71; padding:4px 10px; font-size:12px; margin-right:5px;" onclick="approveMaid(${p.id})">Approve</button>
                            <button class="btn-details" style="border-color:#e74c3c; color:#e74c3c; padding:4px 10px; font-size:12px;" onclick="rejectMaid(${p.id})">Reject</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function approveMaid(id) {
    const p = pendingApprovalsList.find(item => item.id === id);
    pendingApprovalsList = pendingApprovalsList.filter(item => item.id !== id);
    maidsDatabase.unshift({
        id: maidsDatabase.length + 1,
        name: p.name,
        category: p.category,
        location: p.location,
        type: "Full-time",
        salary: p.salary,
        experience: p.experience,
        rating: 5.0,
        reviewsCount: 1,
        verified: true,
        img: p.img,
        bio: "Newly approved verified professional background-checked."
    });
    renderAdminApprovalsTable();
    renderAdminMaidsTable();
    renderFeaturedMaids();
    updateAdminDashboardStats();
    alert("Maid profile approved and published to live directory!");
}

function rejectMaid(id) {
    pendingApprovalsList = pendingApprovalsList.filter(item => item.id !== id);
    renderAdminApprovalsTable();
    updateAdminDashboardStats();
    alert("Maid application rejected.");
}

// Admin: Add Maid Form Handler
function handleAdminAddMaid() {
    const newMaid = {
        id: maidsDatabase.length + 1,
        name: document.getElementById('newMaidName').value,
        category: document.getElementById('newMaidCategory').value,
        location: document.getElementById('newMaidLocation').value,
        type: document.getElementById('newMaidType').value,
        salary: parseInt(document.getElementById('newMaidSalary').value),
        experience: document.getElementById('newMaidExp').value,
        rating: 5.0,
        reviewsCount: 1,
        verified: true,
        img: document.getElementById('newMaidImg').value,
        bio: "Newly onboarded professional verified through background check."
    };

    maidsDatabase.unshift(newMaid);
    alert("New maid profile successfully published!");
    switchAdminTab('maids');
    renderFeaturedMaids();
    updateAdminDashboardStats();
}

// Initializer Hooks on Load
window.onload = function() {
    renderFeaturedMaids();
};