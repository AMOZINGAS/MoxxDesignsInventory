import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

interface ToastProps {
  message: string;
  type?: "success" | "error";
  onClose: () => void;
}

export default function Toast({ message, type = "success", onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000); // ⏳ se cierra en 3 segundos
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50 }}   // entra desde abajo
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 50 }}      // sale hacia abajo
        transition={{ duration: 0.4 }}
        className={`fixed bottom-5 right-5 px-4 py-3 rounded-2xl shadow-lg text-white z-50
          ${type === "success" ? "bg-green-600" : "bg-red-600"}`}
      >
        {message}
      </motion.div>
    </AnimatePresence>
  );
}
