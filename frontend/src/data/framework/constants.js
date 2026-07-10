import heroVideo from '../../assets/videos/frameworkHeroVid.mp4'
import Loyalty1 from '../../assets/videos/loyalty_1.mp4';
import Loyalty2 from '../../assets/videos/loyalty_2.mp4';
import Loyalty3 from '../../assets/videos/loyalty_3.mp4';
import Leak1 from '../../assets/images/leak1.jpeg'
import Leak2 from '../../assets/images/leak2.jpeg'
import Leak3 from '../../assets/images/leak3.jpeg'
import Leak4 from '../../assets/images/leak4.jpeg'
import phoneImage from '../../assets/images/mobile_mockup.png';

export const FRAMEWORK_HERO = {
  title: 'The Proven Framework For Predictable Restaurant Revenue',
  subtitle:
    'essential systems that keep customers returning, generating more reviews, and increasing bookings. Build a reliable revenue engine that grows your restaurant without relying on constant promotions.',
  cta: { label: 'Get My Revenue Audit', href: '#audit' },
  stats: [
    { value: '6', label: 'Connected Systems' },
    { value: '8×', label: 'Higher Lifetime Value' },
    { value: '0', label: 'Manual Effort' },
  ],
  heroVideo: heroVideo,
}

export const OS_FRAMEWORK_CARDS = [
  {
    title: "Capture",
    description:
      "Collect customer information and build a valuable customer database. Without customer data there is no retention.",
  },
  {
    title: "Retain",
    description:
      "Create reasons for customers to return through loyalty programs and personalized incentives.",
  },
  {
    title: "Amplify",
    description:
      "Generate reviews, referrals, and social proof. Every satisfied customer becomes a growth channel.",
  },
  {
    title: "Communicate",
    description:
      "Stay visible through strategic WhatsApp and customer messaging campaigns. Restaurants that remain visible remain relevant.",
  },
  {
    title: "Reactivate",
    description:
      "Recover customers who have not visited recently. Often the fastest revenue gains come from customers who already know your brand.",
  },
  {
    title: "Optimize",
    description:
      "Track performance and continuously improve customer engagement and revenue generation. Each system strengthens the next. The result is a self-reinforcing revenue ecosystem.",
  },
];

export const HIDDEN_LEAKS = {
  title: 'Hidden Revenue Leaks',
  subtitle:
    "Customers rarely leave because they're unhappy. They leave because there is no system keeping your restaurant top of mind after their visit.",
  cards: [
    {
      id: 1,
      title: "Customers Don't Leave — They Simply Forget",
      body: "Most customers don't stop visiting because they had a bad experience. Life gets busy, routines change, and new dining options constantly compete for attention. Without consistent follow-up, even satisfied customers gradually forget your restaurant exists.",
      image: Leak1,
    },
    {
      id: 2,
      title: 'The Silent Revenue Leak',
      body: "Unlike other business problems, customer loss rarely comes with a warning sign. No alerts, notifications, or complaints. Customers who once visited regularly simply stop returning, taking future revenue with them without ever being noticed.",
      image: Leak2,
    },

    {
      id: 3,
      title: 'Your Competitors Stay Visible',
      body: "Every day, customers are exposed to promotions from competitors, food delivery apps, social media ads, and new restaurant openings. If your restaurant isn't actively staying connected, someone else is capturing your customers' attention.",
      image: Leak3,
    },

    {
      id: 4,
      title: 'Retention Turns Lost Revenue Into Growth',
      body: "The restaurants that grow consistently don't just attract customers, they build systems that keep relationships alive after every visit. By staying connected, encouraging return visits, and maintaining visibility, restaurants transform one-time guests into loyal regulars.",
      image: Leak4,
    },
  ],
}

export const LOYALTY = {
  title: 'Loyalty That Actually Works',
  subtitle:
    "Customers don't return for more points or discounts. They return when they feel recognized, valued, and connected to your restaurant.",
  quote:
    '"The best loyalty programs do more than offer points and discounts—they create meaningful customer relationships. By making guests feel recognized, rewarded, and part of an exclusive experience, restaurants increase repeat visits, strengthen loyalty, and build long-term revenue."',
  cards: [
    {
      id: 1,
      title: 'Most Loyalty Programs Reward Transactions, Not Relationships',
      body: 'Many restaurants rely on points and discounts to drive repeat visits. The problem is that customers often forget these programs exist. When loyalty is built only around savings, it becomes easy for competitors to win attention with a better offer.',
      video: Loyalty1,
      size: 'large',
    },
    {
      id: 2,
      title: 'Real Loyalty Comes From Recognition',
      body: 'Customers return when they feel valued, not just rewarded. Effective loyalty systems create personalized experiences through milestone celebrations, VIP treatment, tailored rewards, and meaningful interactions that make customers feel like more than just another transaction.',
      video: Loyalty2,
      size: 'small',
    },
    {
      id: 3,
      title: 'Connection Creates Consistent Repeat Revenue',
      body: 'The strongest loyalty programs focus on customer behavior, visit frequency, exclusivity, and community. When customers feel connected to your restaurant, they visit more often, spend more over time, leave positive reviews, and become long-term advocates for your brand.',
      video: Loyalty3,
      size: 'small',
    },
  ],
}

export const loyaltyCards = [
  {
    title: "Most Loyalty Programs Reward Transactions, Not Relationships",
    description: "...",
    video: "/videos/loyalty-1.mp4",
  },
  {
    title: "Real Loyalty Comes From Recognition",
    description: "...",
    video: "/videos/loyalty-2.mp4",
  },
  {
    title: "Connection Creates Consistent Repeat Revenue",
    description: "...",
    video: "/videos/loyalty-3.mp4",
  },
];

export const CUSTOMER_JOURNEY = {
  title: "The Customer Journey That Drives Repeat Revenue",
  subtitle: "High-growth restaurants don't just serve customers once—they systematically bring them back again and again.",
  cards: [
    {
      id: "01",
      title: "Capture Every Customer",
      highlight: "Stop Letting Customers Leave Anonymously",
      body: "Every customer who walks into your restaurant is a future revenue opportunity. Capture contact information and build a customer database that grows with every visit."
    },
    {
      id: "02",
      title: "Stay Top Of Mind",
      highlight: "Follow Up Before They Forget You",
      body: "Most customers don't leave because they dislike your restaurant—they simply get distracted. Strategic follow-ups keep your brand fresh and drive return visits."
    },
    {
      id: "03",
      title: "Create Loyalty Loops",
      highlight: "Give Customers A Reason To Return",
      body: "Loyalty isn't built through discounts alone. Reward repeat behavior with personalized offers, exclusive perks, and experiences customers want to come back for."
    },
    {

    }
  ]
};

export const JOURNEY_DATA = [
  {
    id: "01",
    title: "Capture Every Customer",
    highlight: "Stop Letting Customers Leave Anonymously",
    body: "Every customer who walks into your restaurant is a future revenue opportunity. Capture contact information and build a customer database that grows with every visit."
  },
  {
    id: "02",
    title: "Stay Top Of Mind",
    highlight: "Follow Up Before They Forget You",
    body: "Most customers don't leave because they dislike your restaurant—they simply get distracted. Strategic follow-ups keep your brand fresh and drive return visits."
  },
  {
    id: "03",
    title: "Create Loyalty Loops",
    highlight: "Give Customers A Reason To Return",
    body: "Loyalty isn't built through discounts alone. Reward repeat behavior with personalized offers, exclusive perks, and experiences customers want to come back for."
  },
  {
    id: "04",
    title: "Turn Visits Into Reviews",
    highlight: "Transform Happy Customers Into Social Proof",
    body: "The best time to ask for a review is right after a great experience. Automated review requests help build trust and increase local visibility."
  },
  {
    id: "05",
    title: "Activate Referrals",
    highlight: "Turn Customers Into Brand Ambassadors",
    body: "Satisfied guests naturally recommend great restaurants. Create referral systems that encourage customers to bring friends, family, and colleagues."
  },
  {
    id: "06",
    title: "Maximize Customer Value",
    highlight: "Grow Revenue Without Chasing New Customers",
    body: "When customers return more often, spend more, and refer others, every relationship becomes more valuable and revenue becomes more predictable."
  }
];


export const CTA_SECTION = {
  title: "Build A Restaurant That Grows Beyond Walk-Ins",
  body: "Turn first-time visitors into loyal regulars with a system designed to increase repeat visits, reviews, referrals, and predictable revenue.",
  cta: {
    label: "Get My Revenue Audit",
    href: "#audit"
  },
  image: phoneImage,
};