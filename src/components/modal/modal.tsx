import { createPortal } from "react-dom";

interface ModalProps {
  children: React.ReactNode;
  onClose: () => void;
}

export function Modal({ children, onClose }: ModalProps) {
  const portalRoot = document.getElementById("root-modal")!;

  return createPortal(
    <div className="fixed top-0 left-0 w-full h-full bg-amber-300/30">
      <div className="w-[500px] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-5 rounded-lg shadow-lg">
        <button
          className="absolute top-2 right-2 cursor-pointer hover:text-red-500 transition-colors"
          onClick={onClose}
        >
          X
        </button>
        {children}
      </div>
    </div>,
    portalRoot
  );
}
