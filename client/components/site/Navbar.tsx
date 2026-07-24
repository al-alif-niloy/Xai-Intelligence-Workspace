import { motion } from "framer-motion";
import { Box } from "lucide-react";
import { EASE } from "@/lib/motion";

const links = [
  { href: "#flow", label: "Platform" },
  { href: "#workspace", label: "Workspace" },
  { href: "#automate", label: "Automations" },
];

export function Logo({ size = 28 }: { size?: number }) {
  return (
    <span className="flex items-center gap-3 text-[15px] font-semibold tracking-[-0.03em]">
      <span
        className="grid place-items-center rounded-lg bg-[#b6f54d] text-[#07100e]"
        style={{ height: size, width: size }}
      >
        <Box size={size * 0.57} strokeWidth={2.7} />
      </span>
      Xai
    </span>
  );
}

export default function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="relative z-20 mx-auto flex max-w-[1440px] items-center justify-between px-6 py-7 lg:px-12"
    >
      <Logo />
      <nav className="hidden items-center gap-8 text-sm text-[#abb7ae] md:flex">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="transition hover:text-white">
            {l.label}
          </a>
        ))}
      </nav>
      <button className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium transition hover:border-[#b6f54d] hover:text-[#b6f54d]">
        Book a demo
      </button>
    </motion.header>
  );
}
