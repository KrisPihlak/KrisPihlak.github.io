export interface Project {
  name: string
  category: string
  description: string[]
  technologies: string[]
  links: { label: string; url: string }[]
}

export const projects: Project[] = [
  {
    name: 'Motionlight',
    category: 'Embedded systems · Personal project',
    description: [
      'A motion-controlled smart LED controller built around an ESP32, with C++ firmware and a Vue 3 web app. The project brings together the electronics, embedded software, and browser interface needed to control the lighting.',
      'The work spans breadboard prototyping, electrical schematics, PCB soldering, and 3D modelling and printing of the physical parts. Developing the hardware alongside the firmware and web app makes this a project that extends from a circuit on the workbench to a physical device with its own interface.',
    ],
    technologies: ['ESP32', 'C++', 'Vue 3', 'Electronics', '3D printing'],
    links: [],
  },
  {
    name: 'Artinvest',
    category: 'Web development',
    description: [
      'A minimalist company landing page built with Vue 3 and TypeScript. The page brings together an introduction, the problems the company addresses, its services and qualifications, and a dedicated contact section.',
      'The implementation separates those sections into individual Vue components, alongside a shared header and footer. This keeps the page structure clear and allows content and presentation to be worked on section by section, using Vite for development and production builds.',
    ],
    technologies: ['Vue 3', 'TypeScript', 'Vite'],
    links: [
      { label: 'Source', url: 'https://github.com/KrisPihlak/artinvest' },
    ],
  },
  {
    name: 'Coordinate Transformer',
    category: 'Python · Geospatial tools',
    description: [
      'A Python and Flask application for converting coordinates in both directions between WGS84 and Estonia’s L-EST97 coordinate systems. A browser interface lets users enter coordinates and use the conversion logic without writing Python code.',
      'The transformation logic uses pyproj and is separated from the web application as a reusable Python package. The work includes packaging that library and publishing it to TestPyPI, as well as building the Flask interface around it.',
    ],
    technologies: ['Python', 'Flask', 'pyproj', 'Python packaging'],
    links: [
      {
        label: 'Source',
        url: 'https://github.com/KrisPihlak/coordinate-transformer',
      },
    ],
  },
  {
    name: 'API & UI test automation',
    category: 'Software testing · Demo applications',
    description: [
      'Two Java automation projects covering different layers of an application. The API suite tests authentication, booking CRUD operations, HTTP status codes, and response data against Restful Booker using REST Assured and JUnit.',
      'The browser suite uses Selenide to exercise Swag Labs flows from login and product selection through the shopping cart and checkout. API communication, test data, and test logic are separated in the API project, while the UI project uses the Page Object Model to keep page interactions separate from the tests.',
    ],
    technologies: ['Java', 'REST Assured', 'Selenide', 'JUnit'],
    links: [
      { label: 'API tests', url: 'https://github.com/KrisPihlak/api-testing' },
      { label: 'UI tests', url: 'https://github.com/KrisPihlak/ui-testing' },
    ],
  },
  {
    name: 'Product Price Scraper',
    category: 'Data tools · Course project',
    description: [
      'A general-purpose tool for collecting, storing, and presenting product data. A Python scraper collects product names, prices, and images from websites and stores the results in SQLite.',
      'A Flask REST API exposes the stored products, including filtering by minimum price, and a separate web interface consumes that API. The project is organised into scraping, database, API, and web layers, demonstrating how the individual pieces of a small data pipeline fit together.',
    ],
    technologies: ['Python', 'BeautifulSoup', 'SQLite', 'Flask'],
    links: [
      {
        label: 'Source',
        url: 'https://github.com/KrisPihlak/python-web-scraper',
      },
    ],
  },
  {
    name: 'Snowbonanza',
    category: 'Game development · Full-stack personal project',
    description: [
      'A winter tumbling slot built with Vue 3, TypeScript, and PixiJS. The work covers the game engine, cascading wins, free-spin multipliers, and animated board, with cryptographic randomness driving live spins.',
      'The payout model is checked across a million simulated rounds for RTP, volatility, hit rate, and bonus frequency. Cloudflare Workers and D1 provide persistent cross-device accounts, shared leaderboards, and email-based play-money credit approvals. GitHub pushes trigger automatic deployment, connecting the frontend, game mathematics, backend, and hosting in one project.',
    ],
    technologies: ['Vue 3', 'TypeScript', 'PixiJS', 'Cloudflare Workers', 'D1'],
    links: [
      { label: 'Play', url: 'https://snowbonanza.krismas.dev' },
      { label: 'Source', url: 'https://github.com/KrisPihlak/Snowbonanza' },
      { label: 'Game collection', url: '/projektid/slotid/' },
    ],
  },
]
