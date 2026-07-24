import "./global.css";

import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import Index from "./pages/Index";

// reducedMotion="user" makes every Framer Motion animation honor the
// OS "reduce motion" setting (transforms collapse to instant).
const App = () => (
  <MotionConfig reducedMotion="user">
    <Index />
  </MotionConfig>
);

createRoot(document.getElementById("root")!).render(<App />);
