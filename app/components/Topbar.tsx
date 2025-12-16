import { Menu } from "lucide-react";
import { useState } from "react";

interface TopBarProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const TopBar = ({ open, setOpen }: TopBarProps) => {
  return (
    <div className="flex justify-between items-center p-4 absolute top-0 left-0 right-0 bg-gray-600/60 backdrop-blur-md">
      <img
        src="app/assets/logo/logo_thinking.png"
        alt="Thinking Logo"
        className="w-10 h-10"
      />
      <button onClick={() => setOpen(true)} className="cursor-pointer">
        <Menu className="text-white w-6 h-6" />
      </button>
    </div>
  );
};
