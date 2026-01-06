# Kraves Resto Cafe Website - Implementation Contracts

## Overview
This document outlines the API contracts, data flow, and implementation details for the Kraves Resto Cafe website.

## Frontend Implementation

### Pages Created
1. **Home** (`/`) - Hero section, features, specialties, CTA
2. **About** (`/about`) - Restaurant story, values, Sunday brunch highlight
3. **Menu** (`/menu`) - Complete menu with 8 categories and prices
4. **Gallery** (`/gallery`) - Restaurant and food images with lightbox
5. **Contact** (`/contact`) - Contact form, info cards, Google Maps

### Components Created
- **Header** - Fixed navigation with mobile menu
- **Footer** - Contact info, quick links, opening hours, social media

### Data
- Menu data extracted from provided image and stored in `/app/frontend/src/data/menuData.js`
- No mock data used - real menu items with actual prices
- Images from customer-provided assets

### Key Features
- Click-to-call functionality
- WhatsApp integration
- Google Maps embed
- Responsive design (mobile-first)
- Fast animations and transitions
- Purple and white color scheme

## Backend Implementation

### API Endpoints

#### 1. Health Check
```
GET /api/
Response: { "message": "Kraves Resto Cafe API is running" }
```

#### 2. Submit Contact Form
```
POST /api/contact
Body: {
  "name": string (required, 2-100 chars),
  "email": string (required, valid email),
  "phone": string (optional, max 20 chars),
  "message": string (required, 10-1000 chars)
}
Response: ContactFormSubmission object with id and submitted_at timestamp
```

#### 3. Get Contact Submissions (Admin)
```
GET /api/contact
Response: Array of ContactFormSubmission objects, sorted by submitted_at (descending)
```

### Database Schema

#### Collection: `contact_submissions`
```javascript
{
  _id: ObjectId,
  id: string (UUID),
  name: string,
  email: string,
  phone: string | null,
  message: string,
  submitted_at: datetime
}
```

## Integration Points

### Contact Form Flow
1. User fills out form in `/contact` page
2. Frontend validates required fields
3. POST request sent to `/api/contact` with form data
4. Backend validates data using Pydantic models
5. Data saved to MongoDB `contact_submissions` collection
6. Success/error toast notification shown to user
7. Form cleared on success

### Environment Variables
- **Frontend**: `REACT_APP_BACKEND_URL` - Backend API URL
- **Backend**: `MONGO_URL`, `DB_NAME` - MongoDB connection

## Features Not Requiring Backend
- Menu display (static data)
- Gallery (static images)
- About page (static content)
- Navigation
- Click-to-call (direct tel: links)
- WhatsApp (direct wa.me links)
- Google Maps (iframe embed)

## Testing Checklist
- [x] All pages load correctly
- [x] Navigation works across all pages
- [x] Menu displays all categories and items with prices
- [x] Gallery images load and lightbox works
- [x] Contact form validation works
- [ ] Contact form submits to backend successfully
- [ ] Form submissions saved in database
- [ ] Error handling for failed submissions
- [ ] Mobile responsiveness
- [ ] Click-to-call functionality
- [ ] WhatsApp link functionality
- [ ] Google Maps loads correctly

## Notes
- No authentication required for this static restaurant website
- Contact form submissions stored for admin review
- All styling follows white and purple color scheme
- Fast-paced animations implemented as requested
- Professional, agency-quality design achieved
