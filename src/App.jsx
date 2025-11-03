import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import ContactUs from "./pages/ContactUs";
import AboutUs from "./pages/AboutUs";
import SignInUp from "./Components/SignInUp";
import Patients from "./pages/Patients";
import GenerateDietPlan from "./pages/GenerateDietPlan";
import FoodDatabase from "./pages/FoodDatabase";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Layout from "./Components/Layout";
import Chatbot from "./pages/Chatbot"; // ✅ New Chatbot Page
import ChatbotButton from "./Components/ChatbotButton"; // ✅ Floating Button

const App = () => {
  return (
    <div className="px-4 sm:px-[4vw] md:px-[5vw] lg:px-[6vw]">
      <BrowserRouter>
        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/contactus" element={<ContactUs />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/signinup" element={<SignInUp />} />

          {/* Dashboard + Nested Pages */}
          <Route path="/dashboard" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="patients" element={<Patients />} />
            <Route path="generate-diet" element={<GenerateDietPlan />} />
            <Route path="food-database" element={<FoodDatabase />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* ✅ New Chatbot Page */}
          <Route path="/chatbot" element={<Chatbot />} />
        </Routes>

        {/* ✅ Floating Chatbot Button (Visible on All Pages) */}
        <ChatbotButton />
      </BrowserRouter>
    </div>
  );
};

export default App;

// import React from "react";
// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import Home from "./pages/Home";
// import Dashboard from "./pages/Dashboard";
// import ContactUs from "./pages/ContactUs";
// import AboutUs from "./pages/AboutUs";
// import SignInUp from "./Components/SignInUp";

// import Patients from "./pages/Patients";
// import GenerateDietPlan from "./pages/GenerateDietPlan";
// import FoodDatabase from "./pages/FoodDatabase";
// import Reports from "./pages/Reports";
// import Settings from "./pages/Settings";
// import Layout from "./Components/Layout";

// const App = () => {
//   return (
//     <div className="px-4 sm:px-[4vw] md:px-[5vw] lg:px-[6vw]">
//       <BrowserRouter>
//         <Routes>
//           {/* Public Pages */}
//           <Route path="/" element={<Home />} />
//           <Route path="/contactus" element={<ContactUs />} />
//           <Route path="/aboutus" element={<AboutUs />} />
//           <Route path="/signinup" element={<SignInUp />} />

//           {/* Dashboard + Nested Pages */}
//           <Route path="/dashboard" element={<Layout />}>
//             <Route index element={<Dashboard />} />
//             <Route path="patients" element={<Patients />} />
//             <Route path="generate-diet" element={<GenerateDietPlan />} />
//             <Route path="food-database" element={<FoodDatabase />} />
//             <Route path="reports" element={<Reports />} />
//             <Route path="settings" element={<Settings />} />
//           </Route>
//         </Routes>
//       </BrowserRouter>
//     </div>
//   );
// };

// export default App;
