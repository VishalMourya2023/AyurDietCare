import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ChatbotButton() {
  const navigate = useNavigate();

  return (
    <motion.button
      onClick={() => navigate("/chatbot")}
      className="fixed bottom-8 right-8 z-50 bg-green-600 text-white px-5 py-3 rounded-full shadow-lg border border-green-700 flex items-center gap-2"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 10 }}
      whileHover={{
        scale: 1.1,
        backgroundColor: "#ffffff",
        color: "#15803d",
        transition: { duration: 0.3 },
      }}
      whileTap={{ scale: 0.9 }}
    >
      <motion.div
        animate={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <MessageCircle size={22} />
      </motion.div>
      AI Chatbot
    </motion.button>
  );
}
