
import React from "react";
import { MessageCircle } from "lucide-react";

const WhatsAppButton: React.FC = () => {
  return (
    <a
      href="https://wa.me/923150461419"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 left-6 z-[9999] w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg shadow-green-900/25 hover:scale-110 hover:bg-[#20bd5a] transition-all duration-300"
    >
      <svg
        viewBox="0 0 32 32"
        width="34"
        height="34"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.02 3C8.85 3 3.02 8.82 3.02 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.93 12.93 0 0 0 16.02 29C23.19 29 29 23.17 29 16S23.19 3 16.02 3Zm0 23.8c-2.06 0-4.08-.56-5.83-1.63l-.42-.25-3.97 1.04 1.06-3.87-.28-.44A10.72 10.72 0 1 1 16.02 26.8Zm5.88-8.03c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.51-.16-.73.16-.21.32-.83 1.04-1.02 1.25-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.86-1.6-1.92-1.78-2.24-.19-.32-.02-.5.14-.66.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.4-.26-.62-.53-.54-.73-.55h-.62c-.22 0-.57.08-.86.4-.3.32-1.13 1.1-1.13 2.69 0 1.58 1.16 3.11 1.32 3.33.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.54.27-.75.27-1.39.19-1.53-.08-.14-.3-.22-.62-.38Z" />
      </svg>
    </a>
  );
};

export default WhatsAppButton;
