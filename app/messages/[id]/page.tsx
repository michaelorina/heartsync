"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Send, MoreVertical, Phone, Video } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { mockMatches, mockConversations } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ChatPage() {
  const params = useParams();
  const matchId = params.id as string;
  const match = mockMatches.find((m) => m.id === matchId);
  const conversation = mockConversations[matchId];
  
  const [messages, setMessages] = useState(conversation?.messages || []);
  const [inputMessage, setInputMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputMessage.trim()) return;

    const newMessage = {
      id: `msg-${Date.now()}`,
      senderId: "me",
      text: inputMessage,
      timestamp: new Date(),
    };

    setMessages([...messages, newMessage]);
    setInputMessage("");

    // Simulate reply after 2 seconds
    setTimeout(() => {
      const replyMessage = {
        id: `msg-${Date.now()}`,
        senderId: matchId,
        text: "That's awesome! 😊",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, replyMessage]);
    }, 2000);
  };

  if (!match) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Match not found</h2>
          <Link href="/messages">
            <Button>Back to Messages</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col pb-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-nav border-b border-white/10 px-4 py-4"
      >
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/messages">
              <Button size="icon" variant="ghost" className="rounded-full">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 rounded-full overflow-hidden">
                <Image
                  src={match.profile.photos[0]}
                  alt={match.profile.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="font-semibold">{match.profile.name}</h2>
                <p className="text-xs text-muted-foreground">Active now</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button size="icon" variant="ghost" className="rounded-full">
              <Phone className="h-5 w-5" />
            </Button>
            <Button size="icon" variant="ghost" className="rounded-full">
              <Video className="h-5 w-5" />
            </Button>
            <Button size="icon" variant="ghost" className="rounded-full">
              <MoreVertical className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-2xl mx-auto space-y-4">
          {/* Match notification */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center mb-8"
          >
            <div className="glass-card rounded-3xl p-6 inline-block">
              <div className="relative h-20 w-20 rounded-full overflow-hidden mx-auto mb-3">
                <Image
                  src={match.profile.photos[0]}
                  alt={match.profile.name}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-sm text-muted-foreground">
                You matched with {match.profile.name} on{" "}
                {match.matchedAt.toLocaleDateString()}
              </p>
            </div>
          </motion.div>

          {/* Messages */}
          {messages.map((message, index) => {
            const isMe = message.senderId === "me";
            return (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`flex ${isMe ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[75%] ${
                    isMe
                      ? "bg-primary text-primary-foreground"
                      : "glass-card"
                  } rounded-2xl px-4 py-3`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p
                    className={`text-xs mt-1 ${
                      isMe ? "text-primary-foreground/70" : "text-muted-foreground"
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </motion.div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="px-4 py-3 mb-20">
        <div className="max-w-2xl mx-auto">
          <div className="glass-card rounded-full p-1.5 flex gap-2 items-center">
            <Input
              type="text"
              placeholder="Type a message..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              className="flex-1 bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 px-4 h-10"
            />
            <Button
              size="icon"
              className="rounded-full flex-shrink-0 h-9 w-9"
              onClick={handleSend}
              disabled={!inputMessage.trim()}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

