import { useState } from "react";

const RippleButton = ({ children }) => {
  const [ripples, setRipples] = useState([]);

  const addRipple = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const newRipple = {
      id: Date.now(),
      x, y, size
    };

    setRipples((prev) => [...prev, newRipple]);

    // remove after animation
    setTimeout(() => {
      setRipples((prev) => prev.filter(r => r.id !== newRipple.id));
    }, 600);
  };

  return (
    <button
      onClick={addRipple}
      className="
        relative overflow-hidden
        px-6 py-3
        rounded-full
        bg-[#EC1963] text-white font-semibold
        shadow-lg transition duration-300
        hover:bg-yellow-400 hover:scale-105
        active:scale-95
      "
    >
      {children}
      {ripples.map(ripple => (
        <span
          key={ripple.id}
          className="absolute bg-white opacity-50 rounded-full animate-ripple"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size
          }}
        />
      ))}
    </button>
  );
};

export default RippleButton;
