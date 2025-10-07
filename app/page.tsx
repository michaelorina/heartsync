"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ArrowRight, Sparkles, Users, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="h-screen overflow-hidden flex items-center justify-center px-4 sm:px-6">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Hero Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 lg:space-y-8"
          >
            {/* Logo/Badge */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full"
            >
              <Heart className="h-5 w-5 text-primary" fill="currentColor" />
              <span className="text-sm font-medium">Find Your Match</span>
            </motion.div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
                Where Hearts
                <br />
                <span className="text-primary">Find Rhythm</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
                Connect with people who truly resonate with you. 
                Make meaningful connections that last.
              </p>
            </div>

            {/* CTA Button */}
            <div>
              <Link href="/discover">
                <Button size="lg" className="rounded-full text-base px-8 h-12 group">
                  Start Matching
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex gap-6 lg:gap-8 pt-4"
            >
              <div>
                <div className="text-2xl font-bold text-primary">10K+</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">5K+</div>
                <div className="text-sm text-muted-foreground">Matches</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">95%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Feature Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4 hidden lg:block"
          >
            {/* Feature Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="glass-card p-6 rounded-3xl"
            >
              <div className="flex items-start gap-4">
                <div className="glass p-3 rounded-2xl flex-shrink-0">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Smart Matching</h3>
                  <p className="text-sm text-muted-foreground">
                    Our algorithm finds people who share your interests and values
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Feature Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="glass-card p-6 rounded-3xl"
            >
              <div className="flex items-start gap-4">
                <div className="glass p-3 rounded-2xl flex-shrink-0">
                  <MessageCircle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Instant Connections</h3>
                  <p className="text-sm text-muted-foreground">
                    Start conversations that matter with people who get you
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Feature Card 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="glass-card p-6 rounded-3xl"
            >
              <div className="flex items-start gap-4">
                <div className="glass p-3 rounded-2xl flex-shrink-0">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Genuine People</h3>
                  <p className="text-sm text-muted-foreground">
                    A community focused on real connections and authentic relationships
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Floating Heart */}
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -z-10 top-20 right-20 opacity-20 pointer-events-none"
            >
              <Heart className="h-20 w-20 text-primary" fill="currentColor" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
