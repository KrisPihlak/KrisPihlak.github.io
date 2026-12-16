export interface BackgroundEntry {
  title: string
  organisation: string
  period: string
  description?: string
}

export const experience: BackgroundEntry[] = [
  {
    title: 'Software Engineer',
    organisation: 'Rollo Robotics',
    period: 'Sep 2026 – present',
    description:
      'I develop software for robotic systems, working across robot-side control logic and web-based operator interfaces. My work includes C++ development for autonomous systems, embedded software for microcontrollers, and interfaces for robot monitoring, live video, and remote control. I focus on making these components work reliably together and keeping the software understandable and maintainable.',
  },
  {
    title: 'Co-founder and Product Engineer',
    organisation: 'NICHE',
    period: 'Jul 2025 – present',
    description:
      'Building a marketplace platform with Vue, TypeScript, .NET Core, and PostgreSQL, using Azure and Docker. Frontend-focused full-stack development with Vitest and Playwright tests.',
  },
  {
    title: 'Freelance IT Specialist',
    organisation: 'Upwork',
    period: 'Mar 2025 – present',
    description:
      'QA and software testing for international clients, alongside localisation and translation projects for the Estonian market. Additional work includes point cloud processing and 3D modelling.',
  },
  {
    title: 'Restaurant Manager',
    organisation: 'Võrtsjärve külastuskeskus',
    period: 'Aug 2020 – Sep 2023',
    description:
      'Managed daily restaurant operations, staff, resource allocation, and invoice processing.',
  },
]

export const education: BackgroundEntry[] = [
  {
    title: 'Information Technology',
    organisation: 'TalTech – Tallinn University of Technology',
    period: '2022–2026',
    description: 'Bachelor’s degree.',
  },
  {
    title: 'Secondary education',
    organisation: 'Viljandi Gymnasium',
    period: '2018–2021',
    description: 'Mathematics and physics focus.',
  },
]
