"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Briefcase,
  Edit2,
  Settings,
  LogOut,
  Heart,
  MessageCircle,
  Camera,
} from "lucide-react";
import Image from "next/image";
import { currentUserProfile } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ProfilePage() {
  const [profile, setProfile] = useState(currentUserProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState(profile);
  const [distance, setDistance] = useState([50]);
  const [ageRange, setAgeRange] = useState([18, 35]);

  const handleSave = () => {
    setProfile(editedProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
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
            <User className="h-8 w-8 text-primary" />
            Profile
          </h1>
          <p className="text-muted-foreground">
            Manage your profile and preferences
          </p>
        </motion.div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="glass grid w-full grid-cols-2">
            <TabsTrigger value="profile">My Profile</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            {/* Profile Header */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card rounded-3xl p-6"
            >
              <div className="flex flex-col items-center text-center mb-6">
                <div className="relative mb-4">
                  <div className="relative h-32 w-32 rounded-full overflow-hidden border-4 border-primary/20">
                    <Image
                      src={profile.photos[0]}
                      alt={profile.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {isEditing && (
                    <Button
                      size="icon"
                      className="absolute bottom-0 right-0 rounded-full h-10 w-10"
                    >
                      <Camera className="h-5 w-5" />
                    </Button>
                  )}
                </div>
                <h2 className="text-3xl font-bold">
                  {profile.name}, {profile.age}
                </h2>
                <div className="flex items-center gap-4 mt-2 text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Briefcase className="h-4 w-4" />
                    <span>{profile.occupation}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-center gap-3">
                {!isEditing ? (
                  <Button
                    onClick={() => setIsEditing(true)}
                    className="rounded-full"
                  >
                    <Edit2 className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                ) : (
                  <>
                    <Button
                      onClick={handleSave}
                      className="rounded-full"
                    >
                      Save Changes
                    </Button>
                    <Button
                      onClick={handleCancel}
                      variant="outline"
                      className="rounded-full glass"
                    >
                      Cancel
                    </Button>
                  </>
                )}
              </div>
            </motion.div>

            {/* Profile Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card rounded-3xl p-6 space-y-6"
            >
              <div>
                <label className="text-sm font-medium mb-2 block">Bio</label>
                {isEditing ? (
                  <Textarea
                    value={editedProfile.bio}
                    onChange={(e) =>
                      setEditedProfile({ ...editedProfile, bio: e.target.value })
                    }
                    className="glass border-white/10"
                    rows={3}
                  />
                ) : (
                  <p className="text-foreground/90">{profile.bio}</p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Occupation
                </label>
                {isEditing ? (
                  <Input
                    value={editedProfile.occupation}
                    onChange={(e) =>
                      setEditedProfile({
                        ...editedProfile,
                        occupation: e.target.value,
                      })
                    }
                    className="glass border-white/10"
                  />
                ) : (
                  <p className="text-foreground/90">{profile.occupation}</p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Interests
                </label>
                <div className="flex flex-wrap gap-2">
                  {profile.interests.map((interest) => (
                    <Badge
                      key={interest}
                      variant="secondary"
                      className="glass text-foreground"
                    >
                      {interest}
                      {isEditing && (
                        <button className="ml-2 hover:text-destructive">
                          ×
                        </button>
                      )}
                    </Badge>
                  ))}
                  {isEditing && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="glass rounded-full h-7"
                    >
                      + Add
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card rounded-3xl p-6"
            >
              <h3 className="text-xl font-semibold mb-4">Your Activity</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 glass rounded-2xl">
                  <Heart className="h-6 w-6 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold">42</div>
                  <div className="text-sm text-muted-foreground">Likes Given</div>
                </div>
                <div className="text-center p-4 glass rounded-2xl">
                  <MessageCircle className="h-6 w-6 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold">18</div>
                  <div className="text-sm text-muted-foreground">Conversations</div>
                </div>
              </div>
            </motion.div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            {/* Discovery Preferences */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-3xl p-6 space-y-6"
            >
              <h3 className="text-xl font-semibold">Discovery Preferences</h3>

              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-medium">Maximum Distance</label>
                  <span className="text-sm text-primary">{distance[0]} km</span>
                </div>
                <Slider
                  value={distance}
                  onValueChange={setDistance}
                  max={100}
                  step={1}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-medium">Age Range</label>
                  <span className="text-sm text-primary">
                    {ageRange[0]} - {ageRange[1]}
                  </span>
                </div>
                <Slider
                  value={ageRange}
                  onValueChange={(value) => setAgeRange(value as [number, number])}
                  max={70}
                  min={18}
                  step={1}
                  className="w-full"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Show me on HeartSync</div>
                  <div className="text-sm text-muted-foreground">
                    Make your profile visible to others
                  </div>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Location Services</div>
                  <div className="text-sm text-muted-foreground">
                    Help us find matches near you
                  </div>
                </div>
                <Switch defaultChecked />
              </div>
            </motion.div>

            {/* Notifications */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card rounded-3xl p-6 space-y-4"
            >
              <h3 className="text-xl font-semibold mb-4">Notifications</h3>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">New Matches</div>
                  <div className="text-sm text-muted-foreground">
                    Get notified when you have a new match
                  </div>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Messages</div>
                  <div className="text-sm text-muted-foreground">
                    Get notified about new messages
                  </div>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Likes</div>
                  <div className="text-sm text-muted-foreground">
                    Get notified when someone likes you
                  </div>
                </div>
                <Switch defaultChecked />
              </div>
            </motion.div>

            {/* Account Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card rounded-3xl p-6 space-y-3"
            >
              <Button
                variant="outline"
                className="w-full justify-start glass"
              >
                <Settings className="h-5 w-5 mr-3" />
                Account Settings
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start glass text-destructive hover:text-destructive"
              >
                <LogOut className="h-5 w-5 mr-3" />
                Log Out
              </Button>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

