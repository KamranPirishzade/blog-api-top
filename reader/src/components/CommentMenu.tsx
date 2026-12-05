import { useEffect, useId, useRef, useState } from "react";

type CommentMenuProps = {
  onEdit: () => void;
  onDelete: () => void;
};

export function CommentMenu({ onEdit, onDelete }: CommentMenuProps) {
  const menuId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    function closeOnOutsideClick(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("click", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("click", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  function handleEdit() {
    setIsOpen(false);
    onEdit();
  }

  function handleDelete() {
    setIsOpen(false);
    onDelete();
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-label="Comment options"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen(!isOpen)}
        className="grid size-8 place-items-center rounded-full text-navy-500 transition-colors hover:bg-navy-50 hover:text-navy-900 focus-visible:ring-2 focus-visible:ring-mint-400 focus-visible:outline-none"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="size-5">
          <circle cx="4" cy="10" r="1.75" />
          <circle cx="10" cy="10" r="1.75" />
          <circle cx="16" cy="10" r="1.75" />
        </svg>
      </button>

      {isOpen && (
        <div
          id={menuId}
          className="absolute top-full right-0 z-10 mt-1 flex w-36 flex-col overflow-hidden rounded-md border border-navy-100 bg-white py-1 shadow-[0_8px_24px_-8px_rgb(32_39_52/0.25)]"
        >
          <button
            type="button"
            onClick={handleEdit}
            className="px-4 py-2 text-left text-sm text-navy-900 transition-colors hover:bg-mint-50"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="px-4 py-2 text-left text-sm text-crimson-500 transition-colors hover:bg-crimson-100"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
