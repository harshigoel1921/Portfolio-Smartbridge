import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const currentScroll = window.scrollY;
      const scrollProgress = (currentScroll / totalHeight) * 100;

      setScrollPercent(scrollProgress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-1 z-[100]">
      <div
        className="h-full bg-cyan-400 shadow-lg shadow-cyan-400/50 transition-all duration-150"
        style={{ width: `${scrollPercent}%` }}
      ></div>
    </div>
  );
}