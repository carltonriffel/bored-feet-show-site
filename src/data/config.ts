const platforms = [
  { label: 'YouTube', href: process.env.PODCAST_YOUTUBE_URL, icon: 'lucide:play' },
  { label: 'Spotify', href: process.env.PODCAST_SPOTIFY_URL, icon: 'lucide:audio-lines' },
  { label: 'Apple Podcasts', href: process.env.PODCAST_APPLE_URL, icon: 'lucide:podcast' },
  { label: 'RSS feed', href: process.env.PODCAST_RSS_URL, icon: 'lucide:rss' },
].flatMap(({ href, ...platform }) => href ? [{ ...platform, href }] : [])

export const config = {
  site: {
    name: 'Bored Feet Show',
    title: 'Bored Feet Show | AI Talk for CMs',
    description:
      'AI news, tools, and ideas helping component manufacturers cut the busywork and build better systems.',
    url: process.env.SITE_URL || 'https://carltonriffel.github.io/',
    language: 'en',
  },
  podcast: {
    platforms,
    author: 'Carlton Riffel and Craig Mooney',
    email: process.env.PODCAST_EMAIL || '',
    category: 'Technology',
    explicit: false,
    artwork: '/images/bored-feet-square.jpg',
    copyright: 'Bored Feet Show',
  },
  content: {
    episodes: { perPage: 12 },
    blog: { perPage: 10 },
  },
  navigation: [
    { label: 'Episodes', href: '/episodes/' },
    { label: 'Hosts', href: '/hosts/' },
    { label: 'About', href: '/about/' },
  ],
}
