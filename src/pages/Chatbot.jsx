import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";
import { motion } from "framer-motion";
import { assets } from "../assets/asseets";
import { useNavigate } from "react-router-dom";

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [activeTab, setActiveTab] = useState("General");
  const tabs = [
  "Nutritional Insights",
  "Ayurvedic Metrics Analysis",
  "Progress Tracking",
  "Usage Reports",
  "Data-Driven Recommendations"
]
  const tabRefs = useRef([]);
  const navigate = useNavigate();

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { sender: "user", text: input }]);
    setInput("");

    // Fake AI response — replace with OpenAI API later
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "I'm still learning, but I'll try my best! 🚀",
        },
      ]);
    }, 800);
  };

  // Get underline position & width dynamically
  const [underlineProps, setUnderlineProps] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const activeIndex = tabs.findIndex((t) => t === activeTab);
    if (tabRefs.current[activeIndex]) {
      const tab = tabRefs.current[activeIndex];
      setUnderlineProps({
        left: tab.offsetLeft,
        width: tab.offsetWidth,
      });
    }
  }, [activeTab]);

  return (
    <>
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <img
          src={assets.logo}
          alt="AyurDietCare Logo"
          className="w-44 h-12 mt-5 object-contain"
        />
      </div>

      <div className="flex flex-col min-h-screen bg-gradient-to-b from-white">
        {/* Top Logo */}
        <div className="flex justify-center mt-[-30px]">
          <img src={assets.Chatbotlogo} alt="" className="w-50" />
        </div>

        {/* Welcome Text */}
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-gray-800">
            Hi there, <span className="text-green-600 font-bold">Vishal</span>
          </h1>
          <p className="text-3xl font-medium text-green-700 mt-1">
            How can I help you today?
          </p>
        </div>

        {/* Feature Cards */}
        <div className="flex justify-center gap-4 mt-8 flex-wrap px-4">
          <div className="bg-white shadow-md rounded-2xl px-6 py-5 w-64 text-center hover:shadow-lg transition">
            <p className="font-semibold text-gray-700">Generate True 4K</p>
            <p className="text-gray-500 text-sm">Next-Gen Videos</p>
          </div>
          <div className="bg-white shadow-md rounded-2xl px-6 py-5 w-64 text-center hover:shadow-lg transition">
            <p className="font-semibold text-gray-700">Generate Voiceovers</p>
            <p className="text-gray-500 text-sm">Music, or Sound Effects</p>
          </div>
          <div className="bg-white shadow-md rounded-2xl px-6 py-5 w-64 text-center hover:shadow-lg transition">
            <p className="font-semibold text-gray-700">Interact with</p>
            <p className="text-gray-500 text-sm">the Smartest Data Bot Ever</p>
          </div>
        </div>

        {/* Tabs with Moving Underline */}
        <div className="relative flex justify-center mt-10 space-x-8 font-medium text-gray-600 border-b border-gray-200 pb-2">
          {tabs.map((tab, idx) => (
            <button
              key={tab}
              ref={(el) => (tabRefs.current[idx] = el)}
              onClick={() => setActiveTab(tab)}
              className={`relative pb-2 transition-colors ${
                activeTab === tab ? "text-green-600 font-semibold" : "hover:text-green-500"
              }`}
            >
              {tab}
            </button>
          ))}
          {/* Animated Underline */}
          <motion.div
            className="absolute bottom-0 h-[3px] bg-green-600 rounded-full"
            initial={false}
            animate={{
              left: underlineProps.left,
              width: underlineProps.width,
            }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          />
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 max-w-2xl mx-auto w-full">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`max-w-xs px-4 py-3 rounded-2xl ${
                msg.sender === "user"
                  ? "bg-green-500 text-white ml-auto shadow"
                  : "bg-white text-gray-800 shadow"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        {/* Input Box — shifted up by 100px */}
        <div className="flex items-center gap-3 p-4 border-t bg-white border-green-500 shadow-inner max-w-2xl mx-auto w-full mb-6 rounded-full relative bottom-[100px]">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Can we travel at the speed of light?"
            className="flex-1 rounded-full border border-gray-300 px-5 py-3 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <button
            onClick={handleSend}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-full flex items-center gap-2 shadow transition"
          >
            <Send size={18} />
            Send
          </button>
        </div>
      </div>
    </>
  );
}
