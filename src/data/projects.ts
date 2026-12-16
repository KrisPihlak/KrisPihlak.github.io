export interface Project {
  name: string
  category: string
  year: number
  endYear?: number
  description: string[]
  technologies: string[]
  links: { label: string; url: string }[]
}

export const projects: Project[] = [
  {
    name: 'Motionlight',
    category: 'Embedded systems · Personal project',
    year: 2026,
    description: [
      'A motion-controlled LED controller built around an ESP32, with automatic switch-off, manual control, and eight lighting effects. A responsive dashboard provides colour, brightness, speed, and intensity controls with animated effect previews, while an OLED display shows the device’s status.',
      'The C++ firmware and Vue 3/TypeScript dashboard remain separate components, with the ESP32 running the controller and serving the dashboard from LittleFS storage. The browser interface communicates with the firmware through a local HTTP API, without a separate server or cloud service. The work also spans breadboard prototyping, electrical schematics, PCB soldering, and 3D modelling and printing of the physical parts.',
    ],
    technologies: ['ESP32', 'C++', 'Vue 3', 'TypeScript', 'LittleFS', 'Electronics', '3D printing'],
    links: [
      { label: 'Source', url: 'https://github.com/KrisPihlak/motionlight' },
    ],
  },
  {
    name: 'Artinvest',
    category: 'Web development',
    year: 2026,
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
    name: 'Connect Four',
    category: 'Game development · Console & web',
    year: 2025,
    endYear: 2026,
    description: [
      'A C# Connect Four game with console and ASP.NET Core Razor Pages interfaces sharing the same game engine. It supports human and AI players, configurable board sizes and winning lengths, and a cylindrical board variant where columns wrap around.',
      'The solution separates game rules, domain models, storage, and presentation into individual projects. Games and configurations can be saved using JSON files or SQLite through Entity Framework Core. The AI checks for immediate wins and blocks an opponent’s winning move before choosing another legal move.',
    ],
    technologies: ['C#', '.NET', 'ASP.NET Core', 'Razor Pages', 'Entity Framework Core', 'SQLite'],
    links: [
      { label: 'Source', url: 'https://github.com/KrisPihlak/connect-four' },
    ],
  },
  {
    name: 'Coordinate Transformer',
    category: 'Python · Geospatial tools',
    year: 2022,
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
    year: 2024,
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
    year: 2022,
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
    year: 2026,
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
