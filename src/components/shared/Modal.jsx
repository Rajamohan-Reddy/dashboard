function Modal({
  isOpen,
  onClose,
  children,
}) {

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">

      <div
        onClick={onClose}
        className="absolute inset-0"
      />

      <div className="relative z-10 w-full max-w-lg rounded-[32px] border border-zinc-800 bg-zinc-950 p-6 shadow-2xl">

        {children}

      </div>

    </div>
  );
}

export default Modal;