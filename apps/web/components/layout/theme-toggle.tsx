"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "@/components/common/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button variant="secondary" className="size-10 px-0" aria-label="Toggle theme" disabled>
        <Moon size={17} />
      </Button>
    );
  }

  const nextTheme = resolvedTheme === "dark" ? "light" : "dark";

  return (
    <Button variant="secondary" className="size-10 px-0" aria-label="Toggle theme" onClick={() => setTheme(nextTheme)}>
      {resolvedTheme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
    </Button>
  );
}
