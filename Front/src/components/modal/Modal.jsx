import { useEffect } from "react";

function Modal({
  children,
  onClose,
  closeOnBackdrop = true,
  closeOnEsc = true,
  size = "md",
}) {
  useEffect(() => {
    document.body.style.overflow = "hidden";

    const handleEsc = (e) => {
      if (closeOnEsc && e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEsc);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [closeOnEsc, onClose]);

  const sizes = {
    sm: "max-w-sm",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-6xl",
  };

  return (
    <div
      className="
      fixed inset-0
      z-50
      flex items-center justify-center
      bg-black/50
      p-4
      animate-fadeIn
      "
      onClick={() => {
        if (closeOnBackdrop) {
          onClose();
        }
      }}
    >
      <div
        className={`
        relative
        w-full
        ${sizes[size]}
        rounded-2xl
        bg-white
        shadow-2xl
        animate-modalOpen
        `}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="
          absolute
          right-4
          top-4
          flex
          h-9
          w-9
          items-center
          justify-center
          rounded-full
          text-xl
          transition
          hover:bg-gray-100
          "
        >
          ✕
        </button>

        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Modal;