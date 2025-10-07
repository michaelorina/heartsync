"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X, Info, RotateCcw } from "lucide-react";
import Image from "next/image";
import { SwipeCard } from "@/components/swipe-card";
import { mockProfiles, Profile } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

export default function DiscoverPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [matchAnimation, setMatchAnimation] = useState(false);

  useEffect(() => {
    setProfiles(mockProfiles);
  }, []);

  const handleSwipe = (direction: "left" | "right") => {
    if (direction === "right") {
      // Simulate match (50% chance)
      if (Math.random() > 0.5) {
        setMatchAnimation(true);
        setTimeout(() => setMatchAnimation(false), 2000);
      }
    }

    setCurrentIndex((prev) => prev + 1);
  };

  const handleButtonSwipe = (direction: "left" | "right") => {
    handleSwipe(direction);
  };

  const resetStack = () => {
    setCurrentIndex(0);
  };

  const currentProfile = profiles[currentIndex];
  const nextProfile = profiles[currentIndex + 1];

  if (!profiles.length) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">Loading...</div>
        </div>
      </div>
    );
  }

  if (currentIndex >= profiles.length) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-6"
        >
          <div className="glass-card p-8 rounded-3xl max-w-md mx-auto">
            <Heart className="h-16 w-16 text-primary mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">
              No more profiles nearby
            </h2>
            <p className="text-muted-foreground mb-6">
              Check back later for new people in your area
            </p>
            <Button onClick={resetStack} size="lg" className="rounded-full">
              <RotateCcw className="h-5 w-5 mr-2" />
              Review Again
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 pb-24">
      {/* Match Animation */}
      <AnimatePresence>
        {matchAnimation && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          >
            <div className="glass-card p-12 rounded-3xl text-center">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 0.5,
                  repeat: 2,
                }}
              >
                <Heart
                  className="h-24 w-24 text-primary mx-auto mb-4"
                  fill="currentColor"
                />
              </motion.div>
              <h2 className="text-4xl font-bold">It&apos;s a Match!</h2>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Card Stack */}
      <div className="w-full max-w-md mx-auto">
        <div className="relative h-[600px] mb-8">
          {/* Next card (background) */}
          {nextProfile && (
            <div
              className="absolute inset-0"
              style={{
                transform: "scale(0.95) translateY(10px)",
                opacity: 0.5,
              }}
            >
              <div className="glass-card rounded-3xl h-full overflow-hidden">
                <div className="relative h-full">
                  <Image
                    src={nextProfile.photos[0]}
                    alt={nextProfile.name}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Current card */}
          <AnimatePresence>
            {currentProfile && (
              <motion.div
                key={currentProfile.id}
                initial={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <SwipeCard
                  profile={currentProfile}
                  onSwipe={handleSwipe}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-6">
          <motion.div whileTap={{ scale: 0.9 }}>
            <Button
              size="lg"
              variant="destructive"
              className="h-16 w-16 rounded-full"
              onClick={() => handleButtonSwipe("left")}
            >
              <X className="h-8 w-8" />
            </Button>
          </motion.div>

          <motion.div whileTap={{ scale: 0.9 }}>
            <Button
              size="lg"
              variant="outline"
              className="h-14 w-14 rounded-full glass"
            >
              <Info className="h-6 w-6" />
            </Button>
          </motion.div>

          <motion.div whileTap={{ scale: 0.9 }}>
            <Button
              size="lg"
              className="h-16 w-16 rounded-full bg-green-500 hover:bg-green-600"
              onClick={() => handleButtonSwipe("right")}
            >
              <Heart className="h-8 w-8" fill="currentColor" />
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

