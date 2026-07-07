# MoonSoon Hotel Management Website

A luxurious hotel management platform built with HTML5, CSS3, JavaScript ES6, and Bootstrap 5.

## Features

### User Profile Management
- **Create Profile**: Users can create personal profile cards with name, email, phone, and address
- **Edit Profile**: Modify existing profile information
- **Delete Profile**: Remove profiles from the system

### Resort Booking
- Browse luxury resorts from around the world
- Book resorts with custom preferences
- Select check-in/check-out dates
- Specify number of guests and special requests
- Cancel reservations easily

### Room Booking
- Explore premium room options
- Book rooms based on preferences (Standard, Sea View, Mountain View, Suite)
- Flexible booking with date selection
- Easy cancellation option

### Amenities Exploration
- **Cafeteria**: Gourmet dining with international cuisine
- **Coffee Bars**: Artisan coffee and beverages
- **Fitness Center**: State-of-the-art gym equipment
- **Swimming Pools**: Indoor and outdoor pools

### Contact Management
- Direct communication with hotel management
- Contact form for inquiries and requests
- 24/7 customer service information

## Technology Stack

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with animations and responsive design
- **JavaScript ES6**: Interactive functionality and data management
- **Bootstrap 5**: Responsive UI framework
- **Bootstrap Icons**: Icon library
- **LocalStorage**: Client-side data persistence

## File Structure

```
MoonSoon Hotel Management/
├── index.html          # Main HTML file with all sections
├── styles.css          # Custom CSS styling
├── script.js           # JavaScript functionality
└── README.md          # Project documentation
```

## How to Run

### Option 1: Direct File Open
Simply open `index.html` in any modern web browser.

### Option 2: Local Server (Recommended)
Using Python:
```bash
python -m http.server 8000
```

Using Node.js (with http-server):
```bash
npx http-server
```

Using PHP:
```bash
php -S localhost:8000
```

Then navigate to `http://localhost:8000` in your browser.

## Usage Guide

### 1. Create a Profile
- Navigate to the Profile section
- Fill in your details (name, email, phone, address)
- Click "Create Profile"

### 2. Book a Resort
- Go to the Resorts section
- Browse available resorts
- Click "Book Now" on your preferred resort
- Select your profile, dates, and guest count
- Confirm booking

### 3. Book a Room
- Visit the Rooms section
- Choose from available room types
- Click "Book Room"
- Select preferences and confirm

### 4. Explore Amenities
- Navigate to the Amenities section
- Click "Explore" on any amenity card
- View detailed information and features

### 5. Contact Hotel Management
- Scroll to the Contact section
- Fill out the contact form
- Submit your message

### 6. Manage Bookings
- View all your bookings in the Bookings section
- Cancel any booking with the "Cancel" button

## Data Persistence

All user data (profiles, bookings) is stored in the browser's LocalStorage, ensuring data persists between sessions.

## Responsive Design

The website is fully responsive and works seamlessly on:
- Desktop computers
- Tablets
- Mobile devices

## Features Highlights

- **Modern UI**: Clean, luxurious design with smooth animations
- **Interactive Cards**: Hover effects and transitions
- **Modal Dialogs**: User-friendly forms in modals
- **Real-time Updates**: Instant UI updates on data changes
- **Form Validation**: Required field validation
- **Confirmation Dialogs**: Prevent accidental deletions/cancellations
- **Status Badges**: Visual indicators for booking status
- **Empty States**: Helpful messages when no data exists

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Future Enhancements

Potential features for future versions:
- User authentication system
- Payment integration
- Email notifications
- Advanced search and filters
- Reviews and ratings system
- Multi-language support
- Admin dashboard

## License

This project is created for demonstration purposes.

## Contact

For questions or support, please use the contact form on the website.
