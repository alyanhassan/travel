import { CommunityStory } from '../types';

const STORY_TITLES = [
  'How I Spent 3 Months Working Remotely Across the Italian Lakes',
  'Chasing Northern Lights: A Winter Road Trip Through Iceland',
  'From Tokyo to Kyoto: The Ultimate High-Speed Rail Journey',
  'Backpacking Patagonia on $45 a Day: My Real Expenses',
  'Exploring the Ancient Temples of Petra at Sunrise',
  'Island Hopping in Greece: Finding Quiet Bays in High Season',
  'Street Food Adventures in Penang: A Gourmet Travel Log',
  'Living in a Campervan Across New Zealand\'s South Island'
];

const STORY_IMAGES = [
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1000&q=80'
];

export const STORIES: CommunityStory[] = Array.from({ length: 30 }).map((_, idx) => {
  const title = STORY_TITLES[idx % STORY_TITLES.length];
  return {
    id: `story-${idx + 1}`,
    authorName: ['Clara Vance', 'Julian Rossi', 'Nadia Chen', 'Tariq Al-Mansoor', 'Emma Watson'][idx % 5],
    authorAvatar: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80'
    ][idx % 5],
    locationName: ['Amalfi', 'Reykjavik', 'Kyoto', 'Patagonia', 'Petra'][idx % 5],
    country: ['Italy', 'Iceland', 'Japan', 'Chile', 'Jordan'][idx % 5],
    image: STORY_IMAGES[idx % STORY_IMAGES.length],
    title,
    storySnippet: `When I first landed, I didn't know what to expect. But within hours, the welcoming locals, jaw-dropping scenery, and unbelievable food captured my heart...`,
    fullStory: `When I first landed, I didn't know what to expect. But within hours, the welcoming locals, jaw-dropping scenery, and unbelievable food captured my heart. Here is my complete day-by-day diary, breakdown of costs, favorite coffee shops, and secret photography angles!`,
    tags: ['Solo Travel', 'Digital Nomad', 'Photography', 'Budget Tips'],
    likes: 140 + (idx * 37) % 600,
    saves: 45 + (idx * 19) % 250,
    publishDate: `2026-0${1 + (idx % 6)}-${12 + (idx % 15)}`,
    userType: idx % 2 === 0 ? 'Verified Nomad' : 'Explorer'
  };
});
