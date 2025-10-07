"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Heart, MessageCircle, Flame, User } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  {
    name: "Discover",
    href: "/discover",
    icon: Flame,
  },
  {
    name: "Matches",
    href: "/matches",
    icon: Heart,
  },
  {
    name: "Messages",
    href: "/messages",
    icon: MessageCircle,
  },
  {
    name: "Profile",
    href: "/profile",
    icon: User,
  },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-nav">
      <div className="max-w-2xl mx-auto px-4">
        <div className="flex items-center justify-around h-20">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative flex flex-col items-center justify-center flex-1 h-full"
              >
                <motion.div
                  className={cn(
                    "flex flex-col items-center justify-center gap-1 transition-colors",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="relative">
                    <Icon className="h-6 w-6" />
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute -inset-2 bg-primary/10 rounded-full -z-10"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </div>
                  <span className="text-xs font-medium">{item.name}</span>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

