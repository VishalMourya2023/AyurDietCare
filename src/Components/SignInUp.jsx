import React, { useState } from "react";
import { assets } from "../assets/asseets";
import { useNavigate } from "react-router-dom";

const SignInUp = () => {
  const [activeTab, setActiveTab] = useState("hospital"); // hospital | doctors | patient
  const [isSignIn, setIsSignIn] = useState(true);
  const navigate = useNavigate(); // ✅ Initialize navigation

  const placeholders = {
    hospital: "Hospital Name",
    doctors: "Doctor Name",
    patient: "Patient Name",
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignIn) {
      console.log("Sign In form submitted");
    } else {
      console.log("Sign Up form submitted");
    }
  };

  return (
    <>
      <img
        src={assets.logo}
        alt="logo"
        className="w-44 h-10 mt-5 mb-[-50px]"
         onClick={() => navigate("/")} // ✅ Navigate to home when clicked
      />

      <div className="flex flex-col md:flex-row items-center justify-center min-h-screen bg-white gap-10">
        {/* Left Panel */}
        <div className="flex flex-col justify-center items-center w-full h-145 md:w-1/3 my-5 mx-2 border border-green-700 rounded-xl py-8 ">
          {/* Tabs */}
          <div className="flex gap-3 mb-6">
            {["hospital", "doctors", "patient"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1 rounded-lg border transition ${
                  activeTab === tab
                    ? "bg-green-700 text-white border-green-700"
                    : "bg-white text-green-700 border-green-700"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Title */}
          <h2 className="text-2xl font-bold text-green-800 mb-2">
            {isSignIn ? "Sign In" : "Sign Up"}
          </h2>
          <p className="text-gray-600 mb-6 text-center">
            {isSignIn
              ? "Welcome back — access the full power of AyurDietCare"
              : "Sign up and unlock the full power of AyurDietCare"}
          </p>

          {/* Form */}
          <form className="w-full max-w-sm space-y-4" onSubmit={handleSubmit}>
            {!isSignIn ? (
              <>
                <input
                  type="text"
                  placeholder={placeholders[activeTab]}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                />
                <input
                  type="text"
                  placeholder="Mobile Number"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                />
                <input
                  type="password"
                  placeholder="Create Password"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </>
            ) : (
              <>
                <input
                  type="text"
                  placeholder="Enter Unique ID"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                />
                <input
                  type="password"
                  placeholder="Enter Password"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </>
            )}

            <button
              type="submit"
              className="w-full bg-green-700 text-white py-2 rounded-lg hover:bg-green-800 transition"
            >
              {isSignIn ? "Sign In" : "Sign Up"}
            </button>
          </form>

          {/* Switch between Sign In & Sign Up */}
          <div className="mt-4 text-center">
            {isSignIn ? (
              <p>
                Don’t have an account?{" "}
                <span
                  onClick={() => setIsSignIn(false)}
                  className="text-green-700 font-semibold cursor-pointer hover:underline"
                >
                  Sign Up
                </span>
              </p>
            ) : (
              <p>
                Already have an account?{" "}
                <span
                  onClick={() => setIsSignIn(true)}
                  className="text-green-700 font-semibold cursor-pointer hover:underline"
                >
                  Sign In
                </span>
              </p>
            )}
          </div>
        </div>

        {/* Right Panel — Hidden on Mobile */}
        <div className="hidden lg:flex items-center justify-center w-1/3 h-145 bg-gray-50">
          <img
            src={assets.SignImage}
            alt="Diet Care"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      </div>
    </>
  );
};

export default SignInUp;

// import React, { useState } from "react";
// import { assets } from "../assets/asseets";

// const App = () => {
//   const [activeTab, setActiveTab] = useState("hospital"); // hospital | doctors | patient
//   const [isSignIn, setIsSignIn] = useState(true);

//   // Placeholders for Sign Up only
//   const placeholders = {
//     hospital: "Hospital Name",
//     doctors: "Doctor Name",
//     patient: "Patient Name",
//   };

//   return (
//      <>
//         <img
//           src={assets.logo}
//           alt="logo"
//           className="w-42 h-10 mt-5 mb-[-100px]"
//         />
//         <div className="flex flex-col min-h-screen bg-white">
//             {/* Main Content */}
//             <div className="flex flex-col md:flex-row flex-1">
//                 {/* Left Panel */}
//                 <div className="flex flex-col justify-center items-center w-full md:w-1/2 p-6">
//                 {/* Tabs */}
//                 <div className="flex gap-3 mb-6">
//                     {["hospital", "doctors", "patient"].map((tab) => (
//                     <button
//                         key={tab}
//                         onClick={() => setActiveTab(tab)}
//                         className={`px-4 py-2 rounded-lg border transition ${
//                         activeTab === tab
//                             ? "bg-green-700 text-white border-green-700"
//                             : "bg-white text-green-700 border-green-700"
//                         }`}
//                     >
//                         {tab.charAt(0).toUpperCase() + tab.slice(1)}
//                     </button>
//                     ))}
//                 </div>

//                 {/* Title */}
//                 <h2 className="text-2xl font-bold text-green-800 mb-2">
//                     {isSignIn ? "Sign In" : "Sign Up"}
//                 </h2>
//                 <p className="text-gray-600 mb-6 text-center">
//                     {isSignIn
//                     ? "Welcome back — access the full power of Unixa"
//                     : "Sign up and unlock the full power of Unixa"}
//                 </p>

//                 {/* Form */}
//                 <form className="w-full max-w-sm space-y-4">
//                     {/* SIGN UP FORM */}
//                     {!isSignIn ? (
//                     <>
//                         <input
//                         type="text"
//                         placeholder={placeholders[activeTab]}
//                         className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
//                         />
//                         <input
//                         type="text"
//                         placeholder="Mobile Number"
//                         className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
//                         />
//                         <input
//                         type="email"
//                         placeholder="Email Address"
//                         className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
//                         />
//                         <input
//                         type="password"
//                         placeholder="Create Password"
//                         className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
//                         />
//                         <input
//                         type="password"
//                         placeholder="Confirm Password"
//                         className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
//                         />
//                     </>
//                     ) : (
//                     /* SIGN IN FORM */
//                     <>
//                         <input
//                         type="text"
//                         placeholder="Enter Unique ID"
//                         className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
//                         />
//                         <input
//                         type="password"
//                         placeholder="Enter Password"
//                         className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
//                         />
//                     </>
//                     )}

//                     <button
//                     type="submit"
//                     className="w-full bg-green-700 text-white py-2 rounded-lg hover:bg-green-800 transition"
//                     >
//                     {isSignIn ? "Sign In" : "Sign Up"}
//                     </button>
//                 </form>

//                 {/* Switch between Sign In & Sign Up */}
//                 <div className="mt-4 text-center">
//                     {isSignIn ? (
//                     <p>
//                         Don’t have an account?{" "}
//                         <span
//                         onClick={() => setIsSignIn(false)}
//                         className="text-green-700 font-semibold cursor-pointer hover:underline"
//                         >
//                         Sign Up
//                         </span>
//                     </p>
//                     ) : (
//                     <p>
//                         Already have an account?{" "}
//                         <span
//                         onClick={() => setIsSignIn(true)}
//                         className="text-green-700 font-semibold cursor-pointer hover:underline"
//                         >
//                         Sign In
//                         </span>
//                     </p>
//                     )}
//                 </div>
//                 </div>

//                 {/* Right Panel — Hidden on Mobile */}
//                 <div className="hidden md:flex items-center justify-center w-1/3 bg-gray-50">
//                     <img
//                         src={assets.SignImage}
//                         alt="Diet Care"
//                         className="w-full h-full object-cover rounded-lg"
//                     />
//                 </div>
//             </div>
//         </div>
//      </>
//   );
// };

// export default App;
