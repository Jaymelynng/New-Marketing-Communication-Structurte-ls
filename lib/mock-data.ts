export type Status = "todo" | "in-progress" | "complete"

export type NewsItem = {
  id: string
  title: string
  date: string
  preview: string
}

export type ContentCard = {
  id: string
  title: string
  status: Status
  description: string
  tags: string[]
  totalRequired: number
  uploaded: number
  formatIcons: string // e.g. "📸 📹"
}

export const newsItems: NewsItem[] = [
  {
    id: "n1",
    title: "June Performance Recap",
    date: "Aug 05, 2025",
    preview:
      "Content with trainer spotlights saw a 14% increase in saves. Short-form wins across all platforms.",
  },
  {
    id: "n2",
    title: "New Brand Asset Pack",
    date: "Aug 02, 2025",
    preview:
      "Updated typography and logo pack now available. Use the new lower-third overlay for reels.",
  },
  {
    id: "n3",
    title: "Content Policy Update",
    date: "Jul 29, 2025",
    preview:
      "Revisions to music usage and UGC approvals. Please review before your next upload cycle.",
  },
]

export const contentCards: ContentCard[] = [
  {
    id: "p1",
    title: "Trainer HIIT Reel",
    status: "in-progress",
    description:
      "High-energy 30s reel showcasing HIIT intervals with quick on-screen tips and captions.",
    tags: ["Reels", "Trainer"],
    totalRequired: 3,
    uploaded: 1,
    formatIcons: "📹",
  },
  {
    id: "p2",
    title: "Gym Tour Carousel",
    status: "todo",
    description:
      "Showcase key areas of the gym, amenities, and staff with a friendly introduction.",
    tags: ["Carousel", "Brand"],
    totalRequired: 6,
    uploaded: 0,
    formatIcons: "📸",
  },
  {
    id: "p3",
    title: "Member Spotlight Post",
    status: "complete",
    description:
      "Interview-style post celebrating a member's progress and their training routine.",
    tags: ["UGC", "Community"],
    totalRequired: 1,
    uploaded: 1,
    formatIcons: "📸 📹",
  },
  {
    id: "p4",
    title: "Nutrition Tips Reel",
    status: "in-progress",
    description:
      "Quick cuts with 3 actionable nutrition tips, branded lower-thirds, and CTA overlay.",
    tags: ["Tips", "Reels"],
    totalRequired: 2,
    uploaded: 1,
    formatIcons: "📹",
  },
  {
    id: "p5",
    title: "Class Schedule Story Set",
    status: "todo",
    description:
      "Template-based story set promoting weekly class schedule with instructor features.",
    tags: ["Stories", "Promo"],
    totalRequired: 4,
    uploaded: 0,
    formatIcons: "📸",
  },
  {
    id: "p6",
    title: "New Equipment Teaser",
    status: "todo",
    description:
      "Short teaser of new equipment arriving next week. Include macro shots and reveals.",
    tags: ["Teaser", "Brand"],
    totalRequired: 2,
    uploaded: 0,
    formatIcons: "📹",
  },
  {
    id: "p7",
    title: "Form Check Carousel",
    status: "in-progress",
    description:
      "Before/after form corrections with arrows and captions. Highlight do/don’t frames.",
    tags: ["Carousel", "Education"],
    totalRequired: 5,
    uploaded: 2,
    formatIcons: "📸",
  },
  {
    id: "p8",
    title: "Coach Q&A Live Clip",
    status: "complete",
    description:
      "Clip from last live session about progressive overload and recovery best practices.",
    tags: ["Clip", "Coach"],
    totalRequired: 1,
    uploaded: 1,
    formatIcons: "📹",
  },
  {
    id: "p9",
    title: "Summer Promo Post",
    status: "todo",
    description:
      "Join now and save campaign. Variant A/B captions for organic and paid repost.",
    tags: ["Promo", "Offer"],
    totalRequired: 1,
    uploaded: 0,
    formatIcons: "📸",
  },
]

// Post detail placeholder
export const postsDetail = [
  {
    id: "p1",
    theme: "HIIT Energy — Fast cuts, bold typography, warm tones",
    creativeNeeded: { count: 3, type: "Reels" },
    socialPlatforms: ["Instagram", "Facebook"],
    conceptGoal:
      "Drive awareness for our HIIT classes by highlighting intensity and coach cues. Aim for saves and shares, with clear CTA to book a free trial.",
    strategy: {
      dataPoint:
        "Best completion rates at 22–35s. Captions with 1 emoji per line improved reads.",
      trendingTopics:
        "‘Back to routine’, ‘Fall reset’, and ‘Low equipment workouts’ are trending.",
      hookIdea:
        "‘Your 30 seconds to feel unstoppable’ over a quick 3-clip montage with whooshes.",
      captionIdea:
        "‘3 reasons HIIT hits different here’ + micro-bullets + soft CTA to book.",
    },
    instructions: [
      {
        id: "a1",
        assetType: "Reel",
        assetName: "Coach Cues Reel",
        focus: "Coach on-screen cues, dynamic angles",
        whatToCapture:
          "3–4 tight shots of movements, one wide establishing shot, coach mic’d if possible.",
        checklist: [
          "Include branded lower-third",
          "Add captions for each cue",
          "End with CTA overlay",
        ],
        formatSpecs: "1080x1920, 24–30fps, MP4/H.264",
        additionalReqs: "Natural light preferred, no copyrighted music",
      },
      {
        id: "a2",
        assetType: "Reel",
        assetName: "Warm-up Snippet",
        focus: "Short warm-up routine",
        whatToCapture:
          "Leg swings, hip openers, and push-up to pike transitions. 1–2 angles each.",
        checklist: ["Pacing under 30s", "Include on-screen step numbers"],
        formatSpecs: "1080x1920, 24–30fps, MP4/H.264",
        additionalReqs: "Keep background clear; avoid logo duplication",
      },
      {
        id: "a3",
        assetType: "Photo",
        assetName: "Coach Portrait",
        focus: "Environmental coach portrait",
        whatToCapture:
          "Coach with equipment in background, soft fill light, shallow depth.",
        checklist: ["Shoot vertical", "Leave headroom for text"],
        formatSpecs: "3000x4000 JPG",
        additionalReqs: "Export sRGB, quality 80–90",
      },
      {
        id: "a4",
        assetType: "Photo",
        assetName: "Action Still",
        focus: "Freeze-frame action still",
        whatToCapture:
          "Mid-rep still of kettlebell swing, capture motion trail if possible.",
        checklist: ["1/500s shutter", "Burst mode"],
        formatSpecs: "3000x4000 JPG",
        additionalReqs: "No motion blur",
      },
    ],
  },
]

export function getPostById(id: string) {
  return postsDetail.find((p) => p.id === id) ?? postsDetail[0]
}
