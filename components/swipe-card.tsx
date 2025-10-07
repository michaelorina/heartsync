"use client";

import { motion, useMotionValue, useTransform, PanInfo } from "framer-motion";
import { MapPin, Briefcase } from "lucide-react";
import Image from "next/image";
import { Profile } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

interface SwipeCardProps {
  profile: Profile;
  onSwipe: (direction: "left" | "right") => void;
  style?: React.CSSProperties;
}

export function SwipeCard({ profile, onSwipe, style }: SwipeCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-30, 30]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  const handleDragEnd = (_event: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 100) {
      onSwipe(info.offset.x > 0 ? "right" : "left");
    }
  };

  return (
    <motion.div
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
      style={{
        x,
        rotate,
        opacity,
        ...style,
      }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      whileTap={{ cursor: "grabbing" }}
    >
      <div className="glass-card rounded-3xl overflow-hidden h-full flex flex-col">
        {/* Image */}
        <div className="relative h-[60%] overflow-hidden">
          <Image
            src={profile.photos[0]}
            alt={profile.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          
          {/* Action indicators */}
          <motion.div
            className="absolute top-8 left-8 text-green-500 font-bold text-4xl rotate-[-20deg] border-4 border-green-500 px-6 py-2 rounded-2xl"
            style={{
              opacity: useTransform(x, [0, 100], [0, 1]),
            }}
          >
            LIKE
          </motion.div>
          <motion.div
            className="absolute top-8 right-8 text-red-500 font-bold text-4xl rotate-[20deg] border-4 border-red-500 px-6 py-2 rounded-2xl"
            style={{
              opacity: useTransform(x, [-100, 0], [1, 0]),
            }}
          >
            NOPE
          </motion.div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 space-y-4">
          <div>
            <h2 className="text-3xl font-bold">
              {profile.name}, {profile.age}
            </h2>
            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Briefcase className="h-4 w-4" />
                <span>{profile.occupation}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>{profile.distance} km away</span>
              </div>
            </div>
          </div>

          <p className="text-foreground/90 line-clamp-2">{profile.bio}</p>

          <div className="flex flex-wrap gap-2">
            {profile.interests.map((interest) => (
              <Badge
                key={interest}
                variant="secondary"
                className="glass text-foreground"
              >
                {interest}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

