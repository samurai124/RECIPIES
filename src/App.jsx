import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import HomeScreen from "@/pages/HomeScreen"
import AboutUs from "@/pages/AboutUs"
import CommunityHub from "@/pages/CommunityHub"
import RecipePage from "@/pages/RecipePage"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/community" element={<CommunityHub />} />
        <Route path="/recipe/avocado-toast" element={<RecipePage />} />
        {/* Fallback to home */}
        <Route path="*" element={<HomeScreen />} />
      </Routes>
    </Router>
  )
}

export default App
