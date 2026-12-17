import type { Project } from '../types'

/**
 * Every project lives in this one array; `games` and `software` at the bottom
 * pick and order them for the Games and Other pages.
 *
 * `details` is the long form, rendered under the summary when a card is
 * expanded — so adding depth to a project is a data edit here, never a
 * component change.
 */
export const projects: Project[] = [
  // ---------------------------------------------------------------- software
  {
    id: 'dailycodeforce',
    title: 'DailyCodeforce',
    tagline: 'Four fresh Codeforces problems a day, with LeetCode-style editorials.',
    genre: 'Web app',
    description:
      'A daily competitive-programming trainer. Every day it pulls four Codeforces problems, one per difficulty tier, and pairs each with a generated editorial written in the LeetCode style which is in the format of intuition, approach, complexity analysis and C++ reference code. Editorials stay hidden behind an Answer tab so you actually attempt the problem first. The same functionality is exposed through a Discord bot written in Go.',
    status: 'Live — self-hosted on a DigitalOcean droplet behind Nginx',
    details: [
      {
        heading: 'The problem it solves',
        body: "Codeforces has thousands of problems but no way to practice these problems in routine way, so practice either stops completely or turns into aimless scrolling. Picking a problem is its own chore, and some problems don't even have public editorials out there. Therefore I wanted to create a webservice that provides that same experience as the LeetCode daily, which was a fixed set of problems each morning, at a difficulty you can actually clear.",
      },
      {
        heading: 'How it works',
        bullets: [
          'A scheduled job selects four problems a day, one per tier: Beginner (800–1200), Intermediate (1200–1600), Advanced (1600–2000) and Expert (2000+).',
          'A rolling 90-day dedup window keeps a problem from coming back around before you have forgotten it.',
          "Each problem gets a generated editorial in a fixed shape — intuition, approach, complexity, C++ reference solution, and it's kept behind an Answer tab so the attempt comes first.",
          'The Go Discord bot talks to the same database, exposing /daily, /solve, /stats and /leaderboard.',
        ],
      },
      {
        heading: 'Architecture',
        bullets: [
          'Next.js 14 App Router with TypeScript and Tailwind for the web client.',
          'PostgreSQL through Prisma 7 — problems, editorials, submissions and streaks.',
          'A separate Go service using DiscordGo for the bot, reading the same Postgres instance.',
          'Free Gemini Model generates the editorials',
          'Docker Compose brings up web, bot, database and Nginx together.',
        ],
      },
    ],
    track: ['swe'],
    tags: ['Full-stack', 'Competitive Programming', 'Discord Bot'],
    techStack: [
      'Next.js 14',
      'TypeScript',
      'Tailwind CSS',
      'PostgreSQL',
      'Prisma 7',
      'Go',
      'DiscordGo',
      'Docker Compose',
      'Nginx',
    ],
    role: 'Solo',
    year: '2026',
    links: [
      { label: 'Live site', url: 'https://codeforces-practice.com/' },
      { label: 'GitHub', url: 'https://github.com/ElizaldeJoseCS/DailyCodeforce' },
    ],
    media: [
      {
        // Cropped from the top so the product header and all four difficulty
        // tiers survive the card's 16:10 frame; only empty space below is lost.
        type: 'image',
        src: '/assets/dailycodeforce-cover.webp',
        alt: "DailyCodeforce's daily problem set: four cards, one per difficulty tier, each with its tags",
      },
    ],
    featured: true,
    highlighted: true,
  },
  {
    id: 'robinhood-bot',
    title: 'Robinhood Portfolio Bot',
    tagline: 'A Discord bot that checks on my stock portfolio and suggests stocks to look at.',
    genre: 'Discord bot',
    description:
      'A bot in my Discord server that keeps an eye on my Robinhood investing account. Type a command and it tells you how the account is doing right now, or which five stocks currently look most promising. It also posts a portfolio update on its own from a timer. It runs on a virtual private server hosted by DigitalOcean, so it works even when my computer is off.',
    status: 'Live, running 24/7 on a rented server',
    details: [
      {
        heading: 'What you can ask it',
        bullets: [
          '/portfolio: how much the account is worth right now, what it holds (including crypto), and how each holding is doing.',
          '/recommend: the five stocks that currently score best in its analysis.',
          'Without being asked, it posts a portfolio update to a channel on a timer.',
        ],
      },
      {
        heading: 'How it picks stocks',
        bullets: [
          'Every so often it downloads the price history of the 500 biggest US companies (the S&P 500).',
          'It looks for stocks whose price has recently started climbing faster than usual.',
          'It then checks whether the company itself looks healthy, using standard measures like how much profit it makes compared to its price. A stock that is only rising on hype does not make the list.',
          'It saves the results, so /recommend answers instantly instead of redoing all the math each time.',
        ],
      },
      {
        heading: 'How it is built',
        body: 'It is two programs that talk to each other. The Discord side is written in C++, which is good at staying connected and responding quickly. The stock analysis is written in Python, which has the best tools for crunching financial data. Splitting them means I can restart the bot without logging back into Robinhood. Both run on a DigitalOcean server and restart on their own if they crash.',
      },
    ],
    track: ['swe'],
    tags: ['C++', 'Backend', 'Quant', 'Discord Bot'],
    techStack: ['C++', 'D++', 'Python', 'FastAPI', 'pandas', 'yfinance', 'systemd', 'DigitalOcean'],
    role: 'Solo',
    year: '2026',
    links: [{ label: 'GitHub', url: 'https://github.com/ElizaldeJoseCS/robinhood-D--bot' }],
    media: [
      {
        /*
          The brand mark of the service the bot talks to, padded onto the
          site's own ground rather than cropped — the card is object-cover, and
          a 16:10 crop of a wordmark cuts the word in half.
        */
        type: 'image',
        src: '/assets/robinhood-cover.webp',
        alt: 'The Robinhood wordmark and feather logo',
      },
    ],
    featured: true,
  },
  {
    id: 'kurtcobot',
    title: 'KurtCobot',
    tagline: 'Embedded C++ on an Arduino that plays programmed music from raw PWM.',
    genre: 'Embedded',
    description:
      'An embedded C++ application on an Arduino that performs the Nirvana song "Come As You Are" which the notes are hardcoded into the Arduino program using a header file named pitch.h that has all the possible notes that can be played by the speaker attached to the Arduino.',
    status: 'Complete — built on breadboard, then soldered',
    details: [
      {
        heading: 'The hardware half',
        bullets: [
          'Prototyped on breadboard, then soldered the components down to a permanent board.',
        ],
      },
    ],
    track: ['swe'],
    tags: ['Embedded', 'Firmware', 'Hardware'],
    techStack: ['C++', 'Arduino', 'PWM', 'Circuit design'],
    role: 'Solo',
    year: '2024',
    links: [],
    media: [
      {
        /*
          A frame from the demo video, which is portrait 360x640 — so this is a
          landscape band through it rather than a scaled-down whole frame,
          which left the board tiny in the middle of two black bars. 360px is
          the source's full width and therefore the ceiling here.
        */
        type: 'image',
        src: '/assets/kurtcobot-cover.webp',
        alt: 'The KurtCobot breadboard: an Arduino Nano wired to a speaker, labelled Nirvana Bot',
      },
      {
        /*
          The whole point of this project is what it sounds like, so the clip
          keeps its audio. Remuxed rather than re-encoded — the source was
          already h264/AAC, so the mp4 is the same bytes with faststart on.
          9/16 because it is a phone capture; ProjectCard caps the width of
          portrait clips.
        */
        type: 'video',
        src: '/assets/kurtcobot.mp4',
        poster: '/assets/kurtcobot-poster.jpg',
        alt: 'The breadboard playing a programmed melody through a speaker — with sound',
        aspect: '9 / 16',
      },
    ],
    featured: false,
  },

  // -------------------------------------------------------------- game dev
  {
    id: 'shellscape',
    title: 'Shellscape',
    tagline: 'Possess the guards who made you, and walk out of the lab wearing them.',
    genre: 'Action',
    description:
      'A game-jam action game built for Club Club Jam Jam with a team of five UCLA students, finished and submitted inside the jam window. You play a test subject with no shell of its own: the only way out of the secret lab that made you is to take the guards apart and wear them. You hop bodies to borrow their weapons and get through rooms you cannot survive on your own. Shipped as an HTML5 build playable in the browser.',
    status: 'Released — playable in the browser',
    details: [
      {
        heading: 'Controls',
        bullets: [
          'WASD — move',
          'Left click — shoot',
          'Space — dash',
          'E — possess the shell you are standing next to',
        ],
      },
      {
        heading: 'My Part',
        bullets: [
          'Implemented the movement and interaction system in the game which includes the possession.',
          'Worked on the tutorial scene with the scripted narration and dialogue boxes',
        ],
      },
    ],
    track: ['game'],
    tags: ['Game Jam', 'Action', 'Team of 5'],
    techStack: ['Unity', 'C#', 'HTML5'],
    role: 'Gameplay Programmer',
    year: '2026',
    links: [{ label: 'Play on itch.io', url: 'https://joseelizalde02.itch.io/shellscape' }],
    media: [
      /*
        The real build, embedded from itch.io, and first in the list so the
        modal opens on "play" rather than on a screenshot.

        `18748789` is the HTML5 *upload* id, taken from the Run-game iframe on
        the itch page — it is not the game id in the page URL. Click-to-load is
        not a nicety here: a Unity WebGL build is tens of megabytes.
      */
      {
        type: 'embed',
        src: 'https://itch.io/embed-upload/18748789?color=12101c',
        poster: '/assets/shellscape-cover.webp',
        alt: 'Shellscape, playable in the browser',
        action: 'Play Shellscape',
        /*
          Not a guess and not 16:9 — measured off the live build, which
          `ProjectEmbed` then scales the iframe to instead of cropping it.

          Unity's default WebGL template hard-codes the canvas at 960x600
          (`canvas.style.width = "960px"`) and centres `#unity-container` with
          translate(-50%, -50%). The container is absolutely positioned, so it
          establishes a block formatting context and does contain the floated
          38px `#unity-footer` — the one carrying the fullscreen button that
          actually resizes the canvas. That makes the real content 960 x 638.
          itch's wrapper then insets the game frame 1px on three sides and
          reserves 20px at the bottom for its branding bar: 962 x 659.

          960 x 600 is also too small for the game: Shellscape's menu is laid
          out in constant pixels for 1920 x 1080, so Start, Quit and the volume
          slider all fall off the bottom of the canvas. Measured on the live
          build — 1536 x 960 shows the whole menu, 1600 x 900 still clips Quit,
          so it is height that binds, not aspect. That is a build-side crop and
          it looks the same on itch.io's own page; nothing out here can reach
          across the iframe to resize the canvas.

          When the build is re-uploaded with `canvas.style` at 1920 x 1080,
          these two numbers become 1922 x 1139 (1920 + 2 wide; 1080 + 38 footer
          + 1 inset + 20 bar) and the scaling below does the rest. Do not
          instead make the canvas fill its frame: with a constant-pixel UI a
          responsive canvas would be ~688 CSS px wide in a card and crop even
          harder. Large and scaled down is the right shape here.
        */
        embedWidth: 962,
        embedHeight: 659,
        /*
          And 960 x 600 is too small for the game, which is a separate problem
          from the frame cropping it. Shellscape's menu is laid out in constant
          pixels for 1920 x 1080, so at a 960 x 600 drawing buffer Start, Quit
          and the volume slider all sit below the bottom edge. Measured on the
          live build: 1536 x 960 shows the whole menu, 1600 x 900 still clips
          Quit — height binds, not aspect.

          dpr 2 over a 960-wide canvas is a 1920 x 1200 buffer, which clears it
          with room to spare and matches what the game was authored for. This is
          also the mechanism behind "it works if I zoom in a lot": browser zoom
          raises devicePixelRatio, and the buffer grows with it.
        */
        embedMinDpr: 2,
      },
      { type: 'image', src: '/assets/shellscape-cover.webp', alt: 'Shellscape title screen' },
    ],
    featured: true,
    highlighted: true,
  },
  {
    id: 'jump-the-gun',
    title: 'Jump the Gun',
    tagline: 'A first-person action shooter about a father going after his old mob boss.',
    genre: 'Action',
    description:
      "A single-player first-person action shooter in development at UCLA ACM Studio SRS, where I am Game Director. The narrative follows a father tearing through his former mob boss’s organisation to get his kidnapped daughter back, and the combat is built to match that. It's adrenaline inducing close and fast combat. I lead the design and coordinate implementation across the team, and I wrote the custom physics-based movement controller in C#, replacing Unity’s built-in character controller with hand-written movement and collision logic so the movement felt more unique and smooth. The team works through Git branching and pull requests so several people can land gameplay features in parallel. Still in active development.",
    status: 'In active development at UCLA ACM Studio SRS',
    track: ['game'],
    tags: ['Unity', 'FPS', 'Game Direction', 'In development'],
    techStack: ['Unity', 'C#', 'HLSL', 'ShaderLab', 'Git'],
    role: 'Game Director',
    year: '2025',
    links: [{ label: 'GitHub', url: 'https://github.com/SRS-Jump-the-Gun/JumpTheGunUnityBuild' }],
    media: [
      /*
        The itch.io cover art, pre-cropped from 5:4 to the 16:10 the card
        renders. Cropping here rather than leaving it to `object-cover` is
        deliberate: a centred crop clipped the tops of "Jump" and "p", so this
        is taken 8% down, which keeps the whole title and the character and
        loses only the warehouse floor.
      */
      {
        type: 'image',
        src: '/assets/jtg-cover.webp',
        alt: 'Jump the Gun cover art: the protagonist holding a pistol in a derelict warehouse',
      },
      /*
        Captured from the editor mid-development, which is the point — these
        show the build as it actually stands. H.264 rather than the source
        GIFs: the pair were 41MB as GIF and are 1.9MB as video, and `/assets/*`
        is served on a one-day cache, so the GIFs would have been re-fetched
        constantly. 50/23 is the capture's real aspect, cropped free of the
        letterbox ezgif added and of the editor's status bar.
      */
      {
        type: 'video',
        src: '/assets/jtg-walljump-shockwave.mp4',
        poster: '/assets/jtg-walljump-shockwave.jpg',
        alt: 'Showing off the Wall jumping while a boss enemy fires shockwaves',
        aspect: '50 / 23',
      },
      {
        type: 'video',
        src: '/assets/jtg-parry.mp4',
        poster: '/assets/jtg-parry.jpg',
        alt: 'Parrying an incoming boss projectile at close range',
        aspect: '50 / 23',
      },
    ],
    featured: true,
  },
  {
    id: 'cloudy-critters',
    title: 'Cloudy Critters',
    tagline: 'Build the best zoo on an island floating in the clouds, one card at a time.',
    genre: 'Strategy',
    description:
      'A zoo-building game in development with team Black Belts at UCLA ACM Studio. You build your zoo on a floating island by playing cards from your hand, one week at a time. We are aiming for a Steam release in January 2027.',
    status: 'In development, Steam release planned for January 2027',
    track: ['game'],
    tags: ['ACM Studio', 'Strategy', 'Card game', 'In development'],
    techStack: ['Unity', 'C#'],
    role: 'Game Programmer',
    year: '2026',
    links: [{ label: 'Dev reel on Instagram', url: 'https://www.instagram.com/reel/Deh-lgahuyk/' }],
    media: [
      // A frame from the dev reel, cropped to the card's 16:10.
      {
        type: 'image',
        src: '/assets/cloudy-critters-cover.webp',
        alt: 'Cloudy Critters: an isometric zoo on a floating island, with a hand of building cards below',
      },
      /*
        The team's Instagram reel, rehosted rather than embedded: Instagram's
        embed needs its own script to size the frame, which a click-to-load
        iframe never runs. Re-encoded to 540 wide, 5.9MB down to 3MB.
      */
      {
        type: 'video',
        src: '/assets/cloudy-critters-reel.mp4',
        poster: '/assets/cloudy-critters-reel.jpg',
        alt: 'Development reel: the concept, then building a zoo across the first few weeks',
        aspect: '9 / 16',
      },
    ],
    featured: true,
  },
  {
    id: 'one-tap-cook',
    title: 'One Tap Cook',
    tagline: 'A broke college student becomes a chef using only the spacebar.',
    genre: 'Rhythm',
    description:
      'A rhythm game made for the ACM Studio Jam 2025 by a team of five: art by Emma, writing and level design by Iva, music by Daniel, and programming by Luke and me. Every cooking step is played with one key, in time with the music. Playable in the browser.',
    status: 'Released, playable in the browser',
    track: ['game'],
    tags: ['Game Jam', 'Rhythm', 'Team of 5'],
    techStack: ['Unity', 'C#', 'HTML5'],
    role: 'Programmer',
    year: '2025',
    links: [{ label: 'Play on itch.io', url: 'https://lemmons135.itch.io/one-tap-cook' }],
    media: [
      /*
        `15575469` is the HTML5 upload id from the itch page's Run-game iframe.
        Same Unity template as Shellscape (960 x 600 canvas), so the same
        962 x 659 frame.
      */
      {
        type: 'embed',
        src: 'https://itch.io/embed-upload/15575469?color=12101c',
        poster: '/assets/one-tap-cook-cover.webp',
        alt: 'One Tap Cook, playable in the browser',
        action: 'Play One Tap Cook',
        embedWidth: 962,
        embedHeight: 659,
      },
      { type: 'image', src: '/assets/one-tap-cook-cover.webp', alt: 'One Tap Cook title screen' },
    ],
    featured: false,
  },
  {
    id: 'sunshine-and-rainbows',
    title: 'Sunshine and Rainbows',
    tagline: 'Play as a cute axolotl plushie, bonk piñatas and find your way through hedge mazes.',
    genre: 'Action',
    description:
      'A 3D game made for the ACM Studio Jam 2026 with a team of five. You play as an axolotl plushie bouncing through a sunny world full of rainbows, smashing piñatas and booping other plushies to get through a series of mazes. The day is beautiful and nothing is wrong at all. Download it for Windows on itch.io.',
    status: 'Released, Windows download on itch.io',
    details: [
      {
        heading: 'Controls',
        bullets: ['WASD: move', 'Left click: attack'],
      },
      {
        heading: 'My Part',
        bullets: [
          'Made 3D models and textures in Blender.',
          'Did the sound design and put the sound effects into the game.',
          'Built some of the gameplay logic with Blueprints.',
        ],
      },
    ],
    track: ['game'],
    tags: ['Game Jam', '3D', 'Team of 5'],
    techStack: ['Unreal Engine 5', 'Blueprints', 'Blender'],
    role: '3D Artist, Sound Design',
    year: '2026',
    links: [
      { label: 'Download on itch.io', url: 'https://destroh3.itch.io/sunshine-and-rainbows' },
    ],
    media: [
      {
        type: 'image',
        src: '/assets/sunshine-cover.webp',
        alt: 'The axolotl plushie swinging a lollipop at a pink piñata, which bursts into confetti',
      },
      /*
        Gameplay captures, re-encoded to 960 wide (the five went from 100MB to
        20MB). The bonk clip had an AMD driver popup in the top-right for
        2.3 to 6.1 seconds; it was painted out with ffmpeg's delogo.
      */
      {
        type: 'video',
        src: '/assets/sunshine-bonk.mp4',
        poster: '/assets/sunshine-bonk.jpg',
        alt: 'Bonking piñatas, which burst into confetti',
      },
      {
        type: 'video',
        src: '/assets/sunshine-boop.mp4',
        poster: '/assets/sunshine-boop.jpg',
        alt: 'Running through a hedge maze to boop a plushie',
      },
      {
        type: 'video',
        src: '/assets/sunshine-rainbows.mp4',
        poster: '/assets/sunshine-rainbows.jpg',
        alt: 'Dodging rainbows in a hedge corridor',
      },
      {
        type: 'video',
        src: '/assets/sunshine-smash.mp4',
        poster: '/assets/sunshine-smash.jpg',
        alt: 'Smashing a field full of piñatas',
      },
      {
        type: 'video',
        src: '/assets/sunshine-cutscene.mp4',
        poster: '/assets/sunshine-cutscene.jpg',
        alt: 'The ending cutscene, where the cheerful world turns out not to be what it seemed',
      },
    ],
    featured: true,
  },
  {
    id: 'smithing-game',
    title: 'Smithing Game',
    tagline: 'Hammer a glowing ingot into whatever the last players asked for.',
    genre: 'Simulation',
    description:
      'A game made for Ludum Dare 60 (theme: "Old Tech") with a team of five. You get a metal ingot and have to hammer and cut it into the shape on the prompt. The prompts come from earlier players: when you finish, you leave a suggestion for someone else, and those are stored in a Supabase database. Playable in the browser.',
    status: 'Released, playable in the browser',
    details: [
      {
        heading: 'Controls',
        bullets: [
          'WASD: move',
          'Left click: hammer (hold for more power)',
          'Hold R: rotate the ingot, F: reset rotation',
          'Q: shears, X or right click: change cutting direction',
          'Backspace: reset the ingot',
        ],
      },
      {
        heading: 'My Part',
        bullets: [
          'Programmed the core gameplay: swinging the hammer and how hard it hits.',
          'Built the deformation that lets the ingot change shape where you hit it.',
          'Wrote the metal ingot shader.',
        ],
      },
    ],
    track: ['game'],
    tags: ['Game Jam', 'Ludum Dare 60', 'Team of 5'],
    techStack: ['Unity', 'C#', 'Shaders', 'Supabase'],
    role: 'Gameplay Programmer',
    year: '2026',
    links: [
      { label: 'Play on itch.io', url: 'https://0megq.itch.io/smithing-game' },
      { label: 'Ludum Dare page', url: 'https://ldjam.com/events/ludum-dare/60/smithing-game' },
    ],
    media: [
      {
        type: 'embed',
        src: 'https://itch.io/embed-upload/19891925?color=12101c',
        poster: '/assets/smithing-cover.webp',
        alt: 'Smithing Game, playable in the browser',
        action: 'Play Smithing Game',
        /*
          The build pins its canvas at 1920 x 1080 CSS px (centred, top-aligned),
          and itch's wrapper adds a 1px border and a 20px footer: 1922 x 1101.
          Anything smaller crops the menu off the bottom.
        */
        embedWidth: 1922,
        embedHeight: 1101,
      },
      {
        type: 'image',
        src: '/assets/smithing-cover.webp',
        alt: 'Smithing Game title art: a small gold horse forged on an anvil',
      },
    ],
    featured: false,
  },
]

const byOrder = (ids: string[]) =>
  ids.map((id) => {
    const project = projects.find((p) => p.id === id)
    if (!project) throw new Error(`Unknown project id in order list: ${id}`)
    return project
  })

/** The Games page, in this order. */
export const games: Project[] = byOrder([
  'jump-the-gun',
  'cloudy-critters',
  'shellscape',
  'one-tap-cook',
  'smithing-game',
  'sunshine-and-rainbows',
])

/** Software projects on the Other page, in this order. */
export const software: Project[] = byOrder(['dailycodeforce', 'robinhood-bot', 'kurtcobot'])
