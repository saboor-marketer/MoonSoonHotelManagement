// Data Storage
let profiles = JSON.parse(localStorage.getItem('moonsoon_profiles')) || [];
let resortBookings = JSON.parse(localStorage.getItem('moonsoon_resort_bookings')) || [];
let roomBookings = JSON.parse(localStorage.getItem('moonsoon_room_bookings')) || [];

// Resort Data
const resorts = [
    {
        id: 1,
        name: "Paradise Beach Resort",
        location: "Maldives",
        price: 450,
        rating: 5,
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600",
        description: "Experience ultimate luxury in our overwater villas with stunning ocean views."
    },
    {
        id: 2,
        name: "Mountain Retreat",
        location: "Swiss Alps",
        price: 380,
        rating: 5,
        image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600",
        description: "Escape to the mountains with world-class skiing and spa facilities."
    },
    {
        id: 3,
        name: "City Center Suites",
        location: "New York",
        price: 320,
        rating: 4,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
        description: "Modern luxury in the heart of Manhattan with breathtaking city views."
    },
    {
        id: 4,
        name: "Tropical Garden Resort",
        location: "Bali",
        price: 280,
        rating: 4,
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600",
        description: "Surrounded by lush gardens and traditional Balinese architecture."
    }
];

// Room Data
const rooms = [
    {
        id: 1,
        name: "Deluxe Suite",
        type: "suite",
        price: 250,
        capacity: 2,
        size: "45 sqm",
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600",
        features: ["King Bed", "Ocean View", "Balcony", "Mini Bar"]
    },
    {
        id: 2,
        name: "Premium Room",
        type: "standard",
        price: 180,
        capacity: 2,
        size: "35 sqm",
        image: "https://images.unsplash.com/photo-1590490360182-f33fe0c94128?w=600",
        features: ["Queen Bed", "City View", "Work Desk", "WiFi"]
    },
    {
        id: 3,
        name: "Family Suite",
        type: "suite",
        price: 350,
        capacity: 4,
        size: "60 sqm",
        image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600",
        features: ["2 Queen Beds", "Living Area", "Kitchenette", "Kids Club Access"]
    },
    {
        id: 4,
        name: "Standard Room",
        type: "standard",
        price: 120,
        capacity: 2,
        size: "28 sqm",
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600",
        features: ["Double Bed", "Garden View", "TV", "WiFi"]
    }
];

// Amenity Details
const amenityDetails = {
    cafeteria: {
        title: "Gourmet Cafeteria",
        image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800",
        description: "Our world-class cafeteria offers a diverse menu featuring international cuisine prepared by award-winning chefs. Open 24/7 with both buffet and à la carte options.",
        features: ["International Cuisine", "24/7 Service", "Vegetarian Options", "Kids Menu", "Private Dining"]
    },
    coffee: {
        title: "Artisan Coffee Bars",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800",
        description: "Start your day with premium coffee from around the world. Our skilled baristas craft everything from classic espressos to signature creations.",
        features: ["Premium Coffee Beans", "Pastries & Snacks", "Free WiFi", "Outdoor Seating", "Coffee Workshops"]
    },
    gym: {
        title: "State-of-the-Art Fitness Center",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800",
        description: "Maintain your fitness routine in our fully equipped gym featuring the latest equipment and personal training services.",
        features: ["Modern Equipment", "Personal Trainers", "Yoga Classes", "Spa Access", "Nutrition Counseling"]
    },
    pool: {
        title: "Luxury Swimming Pools",
        image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800",
        description: "Relax and unwind in our stunning indoor and outdoor pools. Enjoy poolside service, cabanas, and breathtaking views.",
        features: ["Indoor Pool", "Outdoor Pool", "Pool Bar", "Cabanas", "Swimming Lessons"]
    }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderResorts();
    renderRooms();
    renderProfiles();
    renderBookings();
    setupEventListeners();
});

// Render Resorts
function renderResorts() {
    const container = document.getElementById('resorts-container');
    container.innerHTML = resorts.map(resort => `
        <div class="col-md-6 col-lg-3 mb-4">
            <div class="card h-100">
                <img src="${resort.image}" class="card-img-top" alt="${resort.name}">
                <span class="price-badge">$${resort.price}/night</span>
                <div class="card-body">
                    <div class="rating">
                        ${'★'.repeat(resort.rating)}${'☆'.repeat(5 - resort.rating)}
                    </div>
                    <h5 class="card-title">${resort.name}</h5>
                    <p class="card-text"><i class="bi bi-geo-alt"></i> ${resort.location}</p>
                    <p class="card-text">${resort.description}</p>
                    <button class="btn btn-primary" onclick="openResortBookingModal(${resort.id})">Book Now</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Render Rooms
function renderRooms() {
    const container = document.getElementById('rooms-container');
    container.innerHTML = rooms.map(room => `
        <div class="col-md-6 col-lg-3 mb-4">
            <div class="card h-100">
                <img src="${room.image}" class="card-img-top" alt="${room.name}">
                <span class="price-badge">$${room.price}/night</span>
                <div class="card-body">
                    <h5 class="card-title">${room.name}</h5>
                    <p class="card-text">
                        <i class="bi bi-people"></i> ${room.capacity} guests | 
                        <i class="bi bi-rulers"></i> ${room.size}
                    </p>
                    <p class="card-text">
                        <strong>Features:</strong><br>
                        ${room.features.map(f => `<small>• ${f}</small>`).join('<br>')}
                    </p>
                    <button class="btn btn-primary" onclick="openRoomBookingModal(${room.id})">Book Room</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Render Profiles
function renderProfiles() {
    const container = document.getElementById('profiles-container');
    const profileSelects = document.querySelectorAll('#resort-profile, #room-profile');
    
    if (profiles.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="bi bi-person-plus"></i>
                <p>No profiles created yet. Create your first profile!</p>
            </div>
        `;
        profileSelects.forEach(select => {
            select.innerHTML = '<option value="">No profiles available</option>';
        });
        return;
    }

    container.innerHTML = profiles.map(profile => `
        <div class="card profile-card">
            <div class="card-body">
                <div>
                    <h5 class="card-title mb-1">${profile.name}</h5>
                    <p class="card-text mb-1">
                        <i class="bi bi-envelope"></i> ${profile.email}<br>
                        <i class="bi bi-telephone"></i> ${profile.phone}
                    </p>
                    ${profile.address ? `<small class="text-muted"><i class="bi bi-geo-alt"></i> ${profile.address}</small>` : ''}
                </div>
                <div class="profile-actions">
                    <button class="btn btn-sm btn-warning" onclick="openEditProfileModal('${profile.id}')">
                        <i class="bi bi-pencil"></i> Edit
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteProfile('${profile.id}')">
                        <i class="bi bi-trash"></i> Delete
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    profileSelects.forEach(select => {
        select.innerHTML = '<option value="">Choose a profile</option>' + 
            profiles.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
    });
}

// Render Bookings
function renderBookings() {
    renderResortBookings();
    renderRoomBookings();
}

function renderResortBookings() {
    const container = document.getElementById('resort-bookings-container');
    
    if (resortBookings.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="bi bi-calendar-x"></i>
                <p>No resort bookings yet.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = resortBookings.map(booking => {
        const resort = resorts.find(r => r.id === booking.resortId);
        const profile = profiles.find(p => p.id === booking.profileId);
        const isCancelled = booking.status === 'cancelled';
        
        return `
            <div class="card booking-card ${isCancelled ? 'cancelled' : ''}">
                <div class="card-body">
                    <div class="booking-info">
                        <h5 class="card-title">${resort?.name || 'Unknown Resort'}</h5>
                        <p class="card-text mb-1">
                            <i class="bi bi-person"></i> ${profile?.name || 'Unknown'}<br>
                            <i class="bi bi-calendar"></i> ${booking.checkIn} to ${booking.checkOut}<br>
                            <i class="bi bi-people"></i> ${booking.guests} guests<br>
                            ${booking.requests ? `<small><i class="bi bi-chat-text"></i> ${booking.requests}</small>` : ''}
                        </p>
                        <span class="badge ${isCancelled ? 'bg-danger' : 'bg-success'}">
                            ${isCancelled ? 'Cancelled' : 'Confirmed'}
                        </span>
                    </div>
                    <div class="booking-actions">
                        ${!isCancelled ? `
                            <button class="btn btn-sm btn-danger" onclick="cancelResortBooking('${booking.id}')">
                                <i class="bi bi-x-circle"></i> Cancel
                            </button>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderRoomBookings() {
    const container = document.getElementById('room-bookings-container');
    
    if (roomBookings.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="bi bi-calendar-x"></i>
                <p>No room bookings yet.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = roomBookings.map(booking => {
        const room = rooms.find(r => r.id === booking.roomId);
        const profile = profiles.find(p => p.id === booking.profileId);
        const isCancelled = booking.status === 'cancelled';
        
        return `
            <div class="card booking-card ${isCancelled ? 'cancelled' : ''}">
                <div class="card-body">
                    <div class="booking-info">
                        <h5 class="card-title">${room?.name || 'Unknown Room'}</h5>
                        <p class="card-text mb-1">
                            <i class="bi bi-person"></i> ${profile?.name || 'Unknown'}<br>
                            <i class="bi bi-calendar"></i> ${booking.checkIn} to ${booking.checkOut}<br>
                            <i class="bi bi-people"></i> ${booking.guests} guests<br>
                            <i class="bi bi-star"></i> ${booking.preferences}
                        </p>
                        <span class="badge ${isCancelled ? 'bg-danger' : 'bg-success'}">
                            ${isCancelled ? 'Cancelled' : 'Confirmed'}
                        </span>
                    </div>
                    <div class="booking-actions">
                        ${!isCancelled ? `
                            <button class="btn btn-sm btn-danger" onclick="cancelRoomBooking('${booking.id}')">
                                <i class="bi bi-x-circle"></i> Cancel
                            </button>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Setup Event Listeners
function setupEventListeners() {
    // Profile Form
    document.getElementById('profile-form').addEventListener('submit', (e) => {
        e.preventDefault();
        createProfile();
    });

    // Edit Profile Form
    document.getElementById('edit-profile-form').addEventListener('submit', (e) => {
        e.preventDefault();
        updateProfile();
    });

    // Resort Booking Form
    document.getElementById('resort-booking-form').addEventListener('submit', (e) => {
        e.preventDefault();
        bookResort();
    });

    // Room Booking Form
    document.getElementById('room-booking-form').addEventListener('submit', (e) => {
        e.preventDefault();
        bookRoom();
    });

    // Contact Form
    document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        submitContactForm();
    });
}

// Profile Management
function createProfile() {
    const profile = {
        id: Date.now().toString(),
        name: document.getElementById('profile-name').value,
        email: document.getElementById('profile-email').value,
        phone: document.getElementById('profile-phone').value,
        address: document.getElementById('profile-address').value
    };

    profiles.push(profile);
    saveProfiles();
    renderProfiles();
    document.getElementById('profile-form').reset();
    alert('Profile created successfully!');
}

function openEditProfileModal(profileId) {
    const profile = profiles.find(p => p.id === profileId);
    if (!profile) return;

    document.getElementById('edit-profile-id').value = profile.id;
    document.getElementById('edit-profile-name').value = profile.name;
    document.getElementById('edit-profile-email').value = profile.email;
    document.getElementById('edit-profile-phone').value = profile.phone;
    document.getElementById('edit-profile-address').value = profile.address || '';

    const modal = new bootstrap.Modal(document.getElementById('editProfileModal'));
    modal.show();
}

function updateProfile() {
    const profileId = document.getElementById('edit-profile-id').value;
    const profileIndex = profiles.findIndex(p => p.id === profileId);
    
    if (profileIndex === -1) return;

    profiles[profileIndex] = {
        ...profiles[profileIndex],
        name: document.getElementById('edit-profile-name').value,
        email: document.getElementById('edit-profile-email').value,
        phone: document.getElementById('edit-profile-phone').value,
        address: document.getElementById('edit-profile-address').value
    };

    saveProfiles();
    renderProfiles();
    renderBookings();
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('editProfileModal'));
    modal.hide();
    alert('Profile updated successfully!');
}

function deleteProfile(profileId) {
    if (!confirm('Are you sure you want to delete this profile?')) return;

    profiles = profiles.filter(p => p.id !== profileId);
    saveProfiles();
    renderProfiles();
    alert('Profile deleted successfully!');
}

function saveProfiles() {
    localStorage.setItem('moonsoon_profiles', JSON.stringify(profiles));
}

// Resort Booking
function openResortBookingModal(resortId) {
    if (profiles.length === 0) {
        alert('Please create a profile first before booking.');
        document.getElementById('profile').scrollIntoView({ behavior: 'smooth' });
        return;
    }

    document.getElementById('resort-id').value = resortId;
    document.getElementById('resort-checkin').value = '';
    document.getElementById('resort-checkout').value = '';
    document.getElementById('resort-guests').value = '';
    document.getElementById('resort-requests').value = '';

    const modal = new bootstrap.Modal(document.getElementById('resortBookingModal'));
    modal.show();
}

function bookResort() {
    const booking = {
        id: Date.now().toString(),
        resortId: parseInt(document.getElementById('resort-id').value),
        profileId: document.getElementById('resort-profile').value,
        checkIn: document.getElementById('resort-checkin').value,
        checkOut: document.getElementById('resort-checkout').value,
        guests: parseInt(document.getElementById('resort-guests').value),
        requests: document.getElementById('resort-requests').value,
        status: 'confirmed',
        createdAt: new Date().toISOString()
    };

    resortBookings.push(booking);
    saveResortBookings();
    renderBookings();
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('resortBookingModal'));
    modal.hide();
    alert('Resort booked successfully!');
}

function cancelResortBooking(bookingId) {
    if (!confirm('Are you sure you want to cancel this booking?')) return;

    const bookingIndex = resortBookings.findIndex(b => b.id === bookingId);
    if (bookingIndex === -1) return;

    resortBookings[bookingIndex].status = 'cancelled';
    saveResortBookings();
    renderBookings();
    alert('Booking cancelled successfully!');
}

function saveResortBookings() {
    localStorage.setItem('moonsoon_resort_bookings', JSON.stringify(resortBookings));
}

// Room Booking
function openRoomBookingModal(roomId) {
    if (profiles.length === 0) {
        alert('Please create a profile first before booking.');
        document.getElementById('profile').scrollIntoView({ behavior: 'smooth' });
        return;
    }

    document.getElementById('room-id').value = roomId;
    document.getElementById('room-checkin').value = '';
    document.getElementById('room-checkout').value = '';
    document.getElementById('room-guests').value = '';
    document.getElementById('room-preferences').value = 'standard';

    const modal = new bootstrap.Modal(document.getElementById('roomBookingModal'));
    modal.show();
}

function bookRoom() {
    const booking = {
        id: Date.now().toString(),
        roomId: parseInt(document.getElementById('room-id').value),
        profileId: document.getElementById('room-profile').value,
        checkIn: document.getElementById('room-checkin').value,
        checkOut: document.getElementById('room-checkout').value,
        guests: parseInt(document.getElementById('room-guests').value),
        preferences: document.getElementById('room-preferences').value,
        status: 'confirmed',
        createdAt: new Date().toISOString()
    };

    roomBookings.push(booking);
    saveRoomBookings();
    renderBookings();
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('roomBookingModal'));
    modal.hide();
    alert('Room booked successfully!');
}

function cancelRoomBooking(bookingId) {
    if (!confirm('Are you sure you want to cancel this booking?')) return;

    const bookingIndex = roomBookings.findIndex(b => b.id === bookingId);
    if (bookingIndex === -1) return;

    roomBookings[bookingIndex].status = 'cancelled';
    saveRoomBookings();
    renderBookings();
    alert('Booking cancelled successfully!');
}

function saveRoomBookings() {
    localStorage.setItem('moonsoon_room_bookings', JSON.stringify(roomBookings));
}

// Amenity Details
function showAmenityDetails(amenityType) {
    const amenity = amenityDetails[amenityType];
    if (!amenity) return;

    document.getElementById('amenity-modal-title').textContent = amenity.title;
    document.getElementById('amenity-modal-body').innerHTML = `
        <img src="${amenity.image}" class="img-fluid rounded mb-3" alt="${amenity.title}">
        <p class="lead">${amenity.description}</p>
        <h5 class="mt-4">Features:</h5>
        <ul class="list-group">
            ${amenity.features.map(feature => `
                <li class="list-group-item">
                    <i class="bi bi-check-circle-fill text-success me-2"></i>${feature}
                </li>
            `).join('')}
        </ul>
    `;

    const modal = new bootstrap.Modal(document.getElementById('amenityModal'));
    modal.show();
}

// Contact Form
function submitContactForm() {
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const subject = document.getElementById('contact-subject').value;
    const message = document.getElementById('contact-message').value;

    // In a real application, this would send data to a server
    console.log('Contact Form Submitted:', { name, email, subject, message });
    
    alert('Thank you for your message! Our team will contact you within 24 hours.');
    document.getElementById('contact-form').reset();
}
