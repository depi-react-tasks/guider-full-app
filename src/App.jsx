import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home/Home.jsx'
import Explore from './pages/Explore/Explore.jsx'
import DestinationDetails from './pages/Explore/DestinationDetails.jsx'
import Trips from './pages/Trips/Trips.jsx'
import TripDetails from './pages/Trips/TripDetails.jsx'
import BookingRequest from './pages/Trips/BookingRequest.jsx'
import Guides from './pages/Guides/Guides.jsx'
import GuideProfile from './pages/Guides/GuideProfile.jsx'
import GuideBooking from './pages/Guides/GuideBooking.jsx'
import Planner from './pages/Planner/Planner.jsx'
import Itinerary from './pages/Planner/Itinerary.jsx'
import Dashboard from './pages/Account/Dashboard.jsx'
import SavedTrips from './pages/Account/SavedTrips.jsx'
import Bookings from './pages/Account/Bookings.jsx'
import ShareGem from './pages/Account/ShareGem.jsx'
import Contact from './pages/Support/Contact.jsx'
import Faqs from './pages/Support/Faqs.jsx'
import About from './pages/About/About.jsx'
import Login from './pages/auth/Login.jsx'
import Signup from './pages/auth/Signup.jsx'
import ForgotPassword from './pages/auth/ForgotPassword.jsx'

// Every screen from the new Stitch project has a route here.
// The app opens on login, as agreed for the team project.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/home" element={<Home />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/explore/:slug" element={<DestinationDetails />} />
      <Route path="/trips" element={<Trips />} />
      <Route path="/trips/:slug" element={<TripDetails />} />
      <Route path="/trips/:slug/book" element={<BookingRequest />} />
      <Route path="/guides" element={<Guides />} />
      <Route path="/guides/:slug" element={<GuideProfile />} />
      <Route path="/guides/:slug/book" element={<GuideBooking />} />
      <Route path="/planner" element={<Planner />} />
      <Route path="/planner/itinerary" element={<Itinerary />} />
      <Route path="/account" element={<Dashboard />} />
      <Route path="/account/trips" element={<SavedTrips />} />
      <Route path="/account/bookings" element={<Bookings />} />
      <Route path="/account/share-gem" element={<ShareGem />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/faqs" element={<Faqs />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  )
}
