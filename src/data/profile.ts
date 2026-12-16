import type { Profile } from '@/types'

export const profile: Profile = {
  name: 'Jose Elizalde',
  firstName: 'Jose',
  tagline:
    'Currently a Computer Science and Engineering Senior at UCLA with aspirations of becoming a game developer!!',
  bio: [
    "My computer science journey began simply because I wanted to gain the technical skills to make video games. :",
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
