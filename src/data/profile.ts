import type { Profile } from '@/types'

export const profile: Profile = {
  name: 'Jose Elizalde',
  firstName: 'Jose',
  tagline:
    'Game developer and Computer Science & Engineering student at UCLA. I make games in Unity and C#, and I am interested in systems, graphics and engine programming.',
  bio: [
    "My computer science journey began simply because I wanted to make my own video games and now my interest have expanded to not only developing and shipping fun and challenging games, but also learning how to build low-level systems like a game engine",
    'My work spans a lot of software, ranging from web services like a Codeforces practice site and a Robinhood portfolio bot, all the way to a published game, Shellscape, and two currently in development, Cloudy Critters and Jump the Gun.',
    'I have worked on the development of many games as a member of UCLA ACM Studio. I am still working on Jump the Gun on my own time. I have participated in many game jams where my teams have published working games on itch.io on multiple occasions.',
    'Before this I spent two summers on research: combinatorics on posets at UCLA, and human-computer interaction at Carnegie Mellon, both of which produced papers with even the CMU paper being accepted to CHI 2026.',
  ],
  roles: ['Game Developer', 'Software Engineer'],
  location: 'Los Angeles, CA',
  email: 'joseelizalde02@g.ucla.edu',
  socials: [
    { label: 'GitHub', url: 'https://github.com/ElizaldeJoseCS', icon: 'github' },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/jose-elizalde-184781342/',
      icon: 'linkedin',
    },
    { label: 'itch.io', url: 'https://joseelizalde02.itch.io/', icon: 'itch' },
    { label: 'Email', url: 'mailto:joseelizalde02@g.ucla.edu', icon: 'mail' },
  ],
  resumes: [
    { label: 'Game Dev', url: '/assets/resume-gamedev.pdf' },
    { label: 'Software', url: '/assets/resume-swe.pdf' },
  ],
  avatarUrl: '/assets/me.webp',
  interests: [
    'Competitive programming',
    'Video Game Programming',
    'Embedded & hardware',
    'Linux',
    'NeoVim',
    'Systems programming',
    'OPENGL',
    'Vulcan',
    'Graphics',
  ],
  today:
    'I am currently a 2nd year transfer at UCLA (Senior) and looking for Summer 2027 internship opportunities and New Grad roles. I\'m keeping busy with coursework and also maintaining my daily Codeforce problem website, continuing development on Jump the Gun, and working on a new game called Cloudy Critters with UCLA\'s ACM Studio that is planned to be released on Steam in January.',
}
