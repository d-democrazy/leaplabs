import { Brain, Atom, Compass, Globe } from "lucide-react";

export const ICON_MAP = {
  Brain,
  Atom,
  Compass,
  Globe,
};

export const CARD_THEMES = [
  {
    // Index 0: Green
    border: "border-2 border-[#16a34a] rounded-none",
    shadow: "shadow-[4px_4px_0px_#16a34a] hover:shadow-[6px_6px_0px_#16a34a]",
    pillClass: "!bg-green-600 !text-white",
    iconBg: "bg-green-600 text-white border-2 border-black",
    expandBtn:
      "bg-green-600 text-white hover:bg-green-700 shadow-[3px_3px_0px_0px_#181818]",
    headerAccent: "border-b-4 border-[#16a34a]",
    blockquote: "border-l-4 border-[#16a34a] bg-green-50/70",
  },
  {
    // Index 1: Yellow
    border: "border-2 border-black rounded-none",
    shadow: "shadow-[4px_4px_0px_#FFDF20] hover:shadow-[6px_6px_0px_#FFDF20]",
    pillClass: "!bg-yellow-300 !text-black",
    iconBg: "bg-[#FFDF20] text-black border-2 border-black",
    expandBtn:
      "bg-[#FFDF20] text-black hover:bg-yellow-300 shadow-[3px_3px_0px_0px_#181818]",
    headerAccent: "border-b-4 border-black",
    blockquote: "border-l-4 border-[#FFDF20] bg-yellow-50/80",
  },
  {
    // Index 2: Blue
    border: "border-2 border-[#2563eb] rounded-none",
    shadow: "shadow-[4px_4px_0px_#2563eb] hover:shadow-[6px_6px_0px_#2563eb]",
    pillClass: "!bg-blue-600 !text-white",
    iconBg: "bg-blue-600 text-white border-2 border-black",
    expandBtn:
      "bg-blue-600 text-white hover:bg-blue-700 shadow-[3px_3px_0px_0px_#181818]",
    headerAccent: "border-b-4 border-[#2563eb]",
    blockquote: "border-l-4 border-[#2563eb] bg-blue-50/70",
  },
  {
    // Index 3: Pink
    border: "border-2 border-[#db2777] rounded-none",
    shadow: "shadow-[4px_4px_0px_#db2777] hover:shadow-[6px_6px_0px_#db2777]",
    pillClass: "!bg-pink-600 !text-white",
    iconBg: "bg-pink-600 text-white border-2 border-black",
    expandBtn:
      "bg-pink-600 text-white hover:bg-pink-700 shadow-[3px_3px_0px_0px_#181818]",
    headerAccent: "border-b-4 border-[#db2777]",
    blockquote: "border-l-4 border-[#db2777] bg-pink-50/70",
  },
];
