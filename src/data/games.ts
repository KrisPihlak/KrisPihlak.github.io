import snowbonanzaImage from '../assets/snowbonanza.jpg'

export interface Game {
  name: string
  author: string
  image: string
  imageAlt: string
  description: string
  highlights: string[]
  technologies: string[]
  playUrl: string
  sourceUrl?: string
}

// Add games once their own krismas.dev subdomain is connected to their deployment.
export const games: Game[] = [
  {
    name: 'Snowbonanza',
    author: 'Kris Pihlak',
    image: snowbonanzaImage,
    imageAlt: 'Snow-covered mountains and a forest beneath the northern lights',
    description:
      'A winter tumbling slot with cascading wins, free spins, and a multiplier that grows through the bonus.',
    highlights: [
      'Cryptographic RNG and payout math checked across a million simulated rounds for RTP, volatility, hit rate, and bonus frequency.',
      'Persistent cross-device accounts, shared leaderboards, and email-based play-money credit approvals.',
      'A Vue interface and PixiJS board, backed by Cloudflare Workers and D1, with automatic GitHub deployment.',
    ],
    technologies: ['Vue 3', 'TypeScript', 'PixiJS', 'Cloudflare Workers', 'D1'],
    playUrl: 'https://snowbonanza.krismas.dev',
    sourceUrl: 'https://github.com/KrisPihlak/Snowbonanza',
  },
]
