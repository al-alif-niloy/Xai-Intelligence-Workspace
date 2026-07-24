import { Box } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8 lg:px-12">
      <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-4 text-xs text-[#718076] sm:flex-row">
        <div className="flex items-center gap-2 font-medium text-[#c3ccc4]">
          <span className="grid h-5 w-5 place-items-center rounded bg-[#b6f54d] text-[#07100e]">
            <Box size={12} />
          </span>
          Xai Intelligence Workspace
        </div>
        <p>Designed for better decisions.</p>
      </div>
    </footer>
  );
}
