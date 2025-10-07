"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { mockMatches } from "@/lib/mock-data";
import { Input } from "@/components/ui/input";

export default function MessagesPage() {
  const [matches] = useState(mockMatches);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMatches = matches.filter((match) =>
    match.profile.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d`;
    if (hours > 0) return `${hours}h`;
    if (minutes > 0) return `${minutes}m`;
    return "now";
  };

  return (
    <div className="min-h-screen px-4 py-8 pb-24">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
            <MessageCircle className="h-8 w-8 text-primary" />
            Messages
          </h1>
          <p className="text-muted-foreground">
            {matches.filter((m) => m.unread).length} unread messages
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 glass border-white/10"
            />
          </div>
        </motion.div>

        {/* Conversations List */}
        <div className="space-y-2">
          {filteredMatches.map((match, index) => (
            <motion.div
              key={match.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link href={`/messages/${match.id}`}>
                <div
                  className={`glass-card rounded-2xl p-4 hover:bg-white/10 transition-all ${
                    match.unread ? "border-primary/50" : ""
                  }`}
                >
                  <div className="flex gap-4">
                    {/* Avatar */}
                    <div className="relative">
                      <div className="relative h-16 w-16 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                          src={match.profile.photos[0]}
                          alt={match.profile.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      {match.unread && (
                        <div className="absolute -top-1 -right-1 h-5 w-5 bg-primary rounded-full flex items-center justify-center text-xs font-bold">
                          1
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-lg font-semibold truncate">
                          {match.profile.name}
                        </h3>
                        <span className="text-xs text-muted-foreground flex-shrink-0">
                          {match.lastMessageTime
                            ? formatTime(match.lastMessageTime)
                            : formatTime(match.matchedAt)}
                        </span>
                      </div>
                      <p
                        className={`text-sm truncate ${
                          match.unread
                            ? "text-foreground font-medium"
                            : "text-muted-foreground"
                        }`}
                      >
                        {match.lastMessage || "Say hi! 👋"}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredMatches.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card rounded-3xl p-12 text-center"
          >
            <MessageCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">
              {searchQuery ? "No conversations found" : "No messages yet"}
            </h2>
            <p className="text-muted-foreground">
              {searchQuery
                ? "Try searching for something else"
                : "Start matching to begin chatting!"}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

