"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, MessageCircle, MapPin, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { mockMatches } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function MatchesPage() {
  const [matches] = useState(mockMatches);

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return "Just now";
  };

  return (
    <div className="min-h-screen px-4 py-8 pb-24">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
            <Heart className="h-8 w-8 text-primary" fill="currentColor" />
            Matches
          </h1>
          <p className="text-muted-foreground">
            {matches.length} people who liked you back
          </p>
        </motion.div>

        {/* Matches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {matches.map((match, index) => (
            <motion.div
              key={match.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="glass-card rounded-2xl overflow-hidden"
            >
              <div className="flex gap-4 p-4">
                {/* Profile Image */}
                <Link
                  href={`/messages/${match.id}`}
                  className="relative h-24 w-24 flex-shrink-0 rounded-xl overflow-hidden"
                >
                  <Image
                    src={match.profile.photos[0]}
                    alt={match.profile.name}
                    fill
                    className="object-cover"
                  />
                  {match.unread && (
                    <div className="absolute top-2 right-2">
                      <div className="h-3 w-3 bg-primary rounded-full animate-pulse" />
                    </div>
                  )}
                </Link>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <Link href={`/messages/${match.id}`}>
                    <h3 className="text-xl font-semibold truncate hover:text-primary transition-colors">
                      {match.profile.name}, {match.profile.age}
                    </h3>
                  </Link>

                  <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>{match.profile.distance} km away</span>
                  </div>

                  {match.lastMessage && (
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                      {match.lastMessage}
                    </p>
                  )}

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {match.lastMessageTime
                        ? formatTime(match.lastMessageTime)
                        : formatTime(match.matchedAt)}
                    </div>
                    <Link href={`/messages/${match.id}`}>
                      <Button
                        size="sm"
                        className="rounded-full"
                        variant={match.unread ? "default" : "outline"}
                      >
                        <MessageCircle className="h-4 w-4 mr-1" />
                        Chat
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Interests */}
              <div className="px-4 pb-4">
                <div className="flex flex-wrap gap-2">
                  {match.profile.interests.slice(0, 3).map((interest) => (
                    <Badge
                      key={interest}
                      variant="secondary"
                      className="text-xs"
                    >
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {matches.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card rounded-3xl p-12 text-center"
          >
            <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">No matches yet</h2>
            <p className="text-muted-foreground mb-6">
              Keep swiping to find your perfect match!
            </p>
            <Link href="/discover">
              <Button size="lg" className="rounded-full">
                Start Swiping
              </Button>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}

