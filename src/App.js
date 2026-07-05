import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import { AppProvider } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";
import BookingModal from "@/components/BookingModal";

import Home from "@/pages/Home";
import Dashboard from "@/pages/Dashboard";

function App() {
  return (
    <AppProvider>
      <div className="App">
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
          <Footer />
          <AuthModal />
          <BookingModal />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#1F211F",
                color: "#FAFAF5",
                border: "1px solid #3A3D3A",
                borderRadius: "16px",
                fontFamily: "DM Sans, sans-serif",
              },
            }}
          />
        </BrowserRouter>
      </div>
    </AppProvider>
  );
}

export default App;
