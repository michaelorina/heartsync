export interface Profile {
  id: string;
  name: string;
  age: number;
  bio: string;
  interests: string[];
  photos: string[];
  distance: number;
  occupation: string;
}

export interface Match {
  id: string;
  profile: Profile;
  matchedAt: Date;
  lastMessage?: string;
  lastMessageTime?: Date;
  unread?: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
}

export interface Conversation {
  matchId: string;
  messages: Message[];
}

// Mock profiles for discovery
export const mockProfiles: Profile[] = [
  {
    id: "1",
    name: "Alex",
    age: 28,
    bio: "Artist and coffee enthusiast ☕ | Love exploring new places and trying new cuisines 🌍",
    interests: ["Art", "Travel", "Coffee", "Photography"],
    photos: ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop"],
    distance: 3,
    occupation: "Graphic Designer"
  },
  {
    id: "2",
    name: "Jordan",
    age: 26,
    bio: "Yoga instructor 🧘 | Plant parent 🌱 | Living life mindfully and seeking genuine connections",
    interests: ["Yoga", "Meditation", "Cooking", "Hiking"],
    photos: ["https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop"],
    distance: 5,
    occupation: "Yoga Instructor"
  },
  {
    id: "3",
    name: "Sam",
    age: 30,
    bio: "Software developer by day, musician by night 🎸 | Looking for someone to jam with",
    interests: ["Music", "Tech", "Gaming", "Concerts"],
    photos: ["https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=600&fit=crop"],
    distance: 7,
    occupation: "Software Developer"
  },
  {
    id: "4",
    name: "Riley",
    age: 27,
    bio: "Adventure seeker 🏔️ | Marathon runner | Living for the next adrenaline rush",
    interests: ["Running", "Hiking", "Rock Climbing", "Travel"],
    photos: ["https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=600&fit=crop"],
    distance: 4,
    occupation: "Marketing Manager"
  },
  {
    id: "5",
    name: "Morgan",
    age: 29,
    bio: "Foodie 🍜 | Amateur chef | Always searching for the best tacos in town",
    interests: ["Cooking", "Food", "Wine", "Travel"],
    photos: ["https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=600&fit=crop"],
    distance: 2,
    occupation: "Culinary Chef"
  },
  {
    id: "6",
    name: "Casey",
    age: 25,
    bio: "Book lover 📚 | Aspiring writer | Let's discuss our favorite stories over tea",
    interests: ["Reading", "Writing", "Coffee Shops", "Art"],
    photos: ["https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=600&fit=crop"],
    distance: 6,
    occupation: "Content Writer"
  },
  {
    id: "7",
    name: "Avery",
    age: 31,
    bio: "Photographer 📷 | Sunset chaser | Capturing moments and making memories",
    interests: ["Photography", "Travel", "Nature", "Art"],
    photos: ["https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=600&fit=crop"],
    distance: 8,
    occupation: "Photographer"
  },
  {
    id: "8",
    name: "Quinn",
    age: 24,
    bio: "Fitness enthusiast 💪 | Personal trainer | Motivating others is my passion",
    interests: ["Fitness", "Nutrition", "Sports", "Travel"],
    photos: ["https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=600&fit=crop"],
    distance: 3,
    occupation: "Personal Trainer"
  }
];

// Mock matches
export const mockMatches: Match[] = [
  {
    id: "m1",
    profile: mockProfiles[1],
    matchedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    lastMessage: "That sounds amazing! When are you free?",
    lastMessageTime: new Date(Date.now() - 30 * 60 * 1000),
    unread: true
  },
  {
    id: "m2",
    profile: mockProfiles[3],
    matchedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    lastMessage: "I'd love to go hiking this weekend!",
    lastMessageTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
    unread: false
  },
  {
    id: "m3",
    profile: mockProfiles[4],
    matchedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    lastMessage: "Have you tried the new taco place downtown?",
    lastMessageTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
    unread: false
  },
  {
    id: "m4",
    profile: mockProfiles[5],
    matchedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    lastMessage: "Just finished reading it! What did you think?",
    lastMessageTime: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    unread: true
  }
];

// Mock conversations
export const mockConversations: { [key: string]: Conversation } = {
  "m1": {
    matchId: "m1",
    messages: [
      {
        id: "msg1",
        senderId: "m1",
        text: "Hey! I saw you're into yoga too 🧘",
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      {
        id: "msg2",
        senderId: "me",
        text: "Yes! I practice almost every day. Do you have a favorite studio?",
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 15 * 60 * 1000)
      },
      {
        id: "msg3",
        senderId: "m1",
        text: "I actually teach at Zen Flow downtown! You should come by sometime",
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
      },
      {
        id: "msg4",
        senderId: "me",
        text: "Oh wow, that's my favorite studio! I'd love to join your class",
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000)
      },
      {
        id: "msg5",
        senderId: "m1",
        text: "That sounds amazing! When are you free?",
        timestamp: new Date(Date.now() - 30 * 60 * 1000)
      }
    ]
  },
  "m2": {
    matchId: "m2",
    messages: [
      {
        id: "msg1",
        senderId: "m2",
        text: "Love your hiking photos! Where was that trail?",
        timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
      },
      {
        id: "msg2",
        senderId: "me",
        text: "Thanks! That was at Eagle Peak. The view was incredible",
        timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000)
      },
      {
        id: "msg3",
        senderId: "m2",
        text: "I'd love to go hiking this weekend!",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
      }
    ]
  },
  "m3": {
    matchId: "m3",
    messages: [
      {
        id: "msg1",
        senderId: "me",
        text: "Your food photos look incredible!",
        timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      },
      {
        id: "msg2",
        senderId: "m3",
        text: "Thank you! I love experimenting with new recipes",
        timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000)
      },
      {
        id: "msg3",
        senderId: "m3",
        text: "Have you tried the new taco place downtown?",
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000)
      }
    ]
  },
  "m4": {
    matchId: "m4",
    messages: [
      {
        id: "msg1",
        senderId: "m4",
        text: "I saw you're reading 'The Midnight Library' too!",
        timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
      },
      {
        id: "msg2",
        senderId: "me",
        text: "Yes! I'm about halfway through. It's so good!",
        timestamp: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000)
      },
      {
        id: "msg3",
        senderId: "m4",
        text: "Just finished reading it! What did you think?",
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
      }
    ]
  }
};

// Current user profile
export const currentUserProfile: Profile = {
  id: "me",
  name: "You",
  age: 28,
  bio: "Living life one adventure at a time 🌟",
  interests: ["Travel", "Music", "Food", "Fitness"],
  photos: ["https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=600&fit=crop"],
  distance: 0,
  occupation: "Product Manager"
};

