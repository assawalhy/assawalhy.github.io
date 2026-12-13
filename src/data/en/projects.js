const projects = {
  projects: [
    {
      title: "Diamond Base",
      featured: true,
      order: 1,
      description: "Booking site for furnished stays in Riyadh, in Arabic and English, with live availability, booking holds, OTP sign-in, online payment and an admin dashboard.",
      image: "/images/projects/diamond-base.jpg",
      link: "https://diamondbase.sa",
      tech: "React 19,Vite,Hono,PostgreSQL,MinIO,Moyasar,Playwright",
      period: "Oct 2026",
      highlights: [
        "Confirms a booking only after the server re-reads the payment from Moyasar and checks the booking id, amount and currency.",
        "Keeps the card fields inside Moyasar's embedded form, so card data never reaches the app.",
        "Admin dashboard for units, images, bookings and payment settings, with separate admin and manager roles.",
        "Vitest unit tests with 80% coverage thresholds, and Playwright end-to-end tests that start their own Postgres and MinIO containers."
      ],
      story: "I rebuilt a static site as a React 19 app with a Hono API. Guests pick dates against live availability, the dates are held while they pay, and the booking is confirmed only after the server re-reads the payment from Moyasar and checks the booking id, amount and currency. Card fields stay inside Moyasar's iframe, so card data never reaches the app. OTP codes go out by SMS, with an email fallback, a 10-minute expiry and a limit of five attempts.",
      future_note: "Staff manage units, images, prices, bookings and payment settings from the admin dashboard, without a code change."
    },
    {
      title: "Irsim",
      featured: true,
      order: 2,
      description: "A local design canvas for HTML boards, with a comment bridge to AI coding agents. The team comments on a board, the agent updates it, then builds the screen after approval.",
      image: "/images/projects/irsim.svg",
      link: "https://github.com/kafbit/irsim",
      tech: "TypeScript,Next.js,React 19,Tailwind CSS,Bun,Playwright",
      period: "Aug 2026 to Present",
      highlights: [
        "Draws the HTML boards in a repository's design folder on a canvas, each in a sandboxed frame.",
        "Delivers comments on a board to the coding agent session, and an Approve button confirms a board before the agent builds the screen.",
        "Connectors for Claude Code, Codex, OpenCode, Pi and Command Code.",
        "Exports every board as a static preview site, built on each pull request."
      ],
      story: "An open source tool from Kafbit that keeps design boards in the repository next to the code. The team comments on a board, the AI coding agent updates it, then builds the screen after approval. It works with Claude Code, Codex, OpenCode and more.",
      talk: {
        title: "Mortakaz talk on Irsim, December 3, 2026",
        link: "https://www.mortakaz.com/events/6b0ff7c5bf18ed7c37450aee"
      }
    },
    {
      title: "TDCO Projects Map",
      featured: true,
      order: 3,
      description: "Bilingual (EN/AR) interactive map of TDCO's construction projects, from an overview of Saudi Arabia's 13 regions to five city maps on Mapbox satellite tiles, with project details, place filters and shareable links.",
      image: "/images/projects/tdco-interactive-map.png",
      link: "https://tdco-interactive-map.pages.dev/",
      tech: "React 19,TypeScript,Vite,Tailwind CSS,Mapbox,Playwright",
      period: "Aug 2026",
      highlights: [
        "Moves from the kingdom overview to a city map and a single project, and keeps the view in the URL so a shared link opens the same place.",
        "Arabic and English, with a right-to-left layout in Arabic.",
        "Points of interest imported from OpenStreetMap and curated per city and category, each with a real Arabic name.",
        "Playwright end-to-end tests run in CI before every deploy to Cloudflare Pages."
      ],
      story: "For TDCO (Technical Dimensions), I built an interactive map of 23 construction projects. It opens on an overview of Saudi Arabia and its 13 regions, drills into five city maps drawn from Mapbox satellite tiles, and opens a project in a sidebar with its images and, where there is one, a video. The Qurtuba project has an interactive viewer with floors and units. Arabic and English share one app with a full RTL layout, and the URL keeps the current view, so a shared link opens the same place. Points of interest come from OpenStreetMap, curated per city and category with real Arabic names, and a guide tour introduces the controls.",
      future_note: "The map data is regenerated from a documented pipeline, so adding or correcting project locations stays quick and reliable as TDCO's portfolio grows."
    },
    {
      title: "ajq",
      featured: true,
      order: 4,
      description: "A jobs-queue daemon for AI coding agents. Agents submit builds and tests instead of running them, and the daemon runs them under concurrency, memory and CPU caps.",
      image: "/images/projects/ajq.png",
      link: "https://github.com/assawalhy/agents-jobs-queue",
      tech: "Python,systemd,launchd,cgroups",
      period: "Oct 2026",
      highlights: [
        "Separate concurrency pools for heavy, normal, service and light jobs, so a lint does not wait behind a long build.",
        "Runs one job at a time per git worktree, so two agents in one checkout never run overlapping commands.",
        "Starts a job only when enough RAM is free, and runs it under a cgroup on Linux with an output cap and a timeout.",
        "Estimates each job's duration from past runs and reports the accuracy with ajq stats."
      ],
      story: "Parallel agents start builds, tests and typechecks at the same time, and the machine runs out of memory. ajq puts one daemon in front of them: a command is queued and gets a job id, the daemon starts it when a slot and enough RAM are free, and the agent reads the output when it finishes. It uses the Python standard library only, starts at boot through systemd or launchd, and ships a skill and hooks for Claude Code, OpenCode, Codex, Kiro and Pi.",
      future_note: "It is covered by 328 tests and runs on Linux and macOS."
    },
    {
      title: "Arabi.js",
      featured: true,
      order: 5,
      description: "JavaScript Arabization based on Babel.js parser. Write JavaScript code using Arabic keywords and identifiers.",
      image: "/images/projects/arabi-js.png",
      link: "https://github.com/arabi-js/arabi",
      tech: "JavaScript,PEG.js,Babel",
      period: "Oct 10, 2020 to May 13, 2021",
      highlights: [
        "Translates Arabic keywords and identifiers into valid JavaScript with the Babel parser.",
        "Translates a single file, a folder with an entry point, or a folder of independent files.",
        "Split into packages for the parser, the translator core and the translation maps of built-in names.",
        "Examples include an HTML canvas drawing and a spinning donut in the terminal."
      ],
      story: "Arabi.js started as a question about language, tooling, and who gets to feel at home while programming. I used Babel's parser ecosystem to translate Arabic keywords and identifiers into valid JavaScript, turning a language experiment into a working developer tool.",
      future_note: "The project is quiet publicly for now, but there are pending development plans. Expect stronger language support and a more polished writing experience when the next update lands."
    },
    {
      title: "Rasm",
      description: "Graphing calculator to plot math functions, draw geometric shapes, and animate them with a powerful expression language.",
      image: "/images/projects/rasm.png",
      link: "https://github.com/assawalhy/rasm",
      tech: "JavaScript,HTML,Sass,PEG.js,Webpack",
      period: "Feb 11, 2020 to Jan 2, 2021",
      story: "Rasm was my early attempt to make mathematical ideas visible and programmable. It combines function plotting, geometric drawing, animation, and a custom expression language, which made it a serious exercise in parsing, rendering, and interface design.",
      future_note: "There are still pending development plans for Rasm. The next chapter is meant to make the expression system and visual output feel much more capable."
    },
    {
      title: "Da7ee7 Bots",
      description: "Dashboard built with Django to automate sending messages to multiple Telegram bots for student services, with the scheduled sends automated in Make.com.",
      image: "/images/projects/da7ee7.jpg",
      link: "https://github.com/assawalhy/da7ee7-bot-dashboard",
      tech: "Python,Django,JavaScript,Bootstrap,Make.com"
    }
  ]
};
export default projects;
