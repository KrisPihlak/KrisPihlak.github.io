<script setup lang="ts">
import { projects } from "./data/projects";
import { experience, education } from "./data/background";
import ContactForm from "./components/ContactForm.vue";
import "./contact.css";

const backgroundGroups = [
  { title: "Experience", entries: experience },
  { title: "Education", entries: education },
];
</script>

<template>
  <div class="portfolio">
    <header class="site-header shell">
      <a class="wordmark" href="#top" aria-label="Kris Pihlak, back to top"
        >KP<span class="wordmark-dot">.</span></a
      >
      <nav class="site-nav" aria-label="Main navigation">
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="/projektid/slotid/">Games</a>
        <a href="#contact">Contact</a>
        <a href="https://github.com/KrisPihlak"
          >GitHub <span aria-hidden="true">↗</span></a
        >
      </nav>
    </header>

    <main id="top" class="shell">
      <section class="intro-section" aria-labelledby="intro-title">
        <p class="eyebrow">Software · Hardware · Practical problem-solving</p>
        <h1 id="intro-title">Kris Pihlak<span class="name-dot">.</span></h1>
        <p class="intro-line">I build, connect, and keep things working.</p>
        <p class="intro-description">
          From custom devices and smart-home integrations to websites and
          existing IT systems. Thoughtful work, with care for the details.
        </p>
        <a class="text-link intro-link" href="#projects"
          >Explore my projects <span aria-hidden="true">↓</span></a
        >
      </section>

      <section
        id="about"
        class="portfolio-section"
        aria-labelledby="about-title"
      >
        <div class="section-intro">
          <p class="eyebrow">01 / About</p>
          <h2 id="about-title">A little about me</h2>
        </div>
        <div class="about-copy">
          <p>
            I’m a hands-on developer who likes understanding how things work,
            and making them work well.
          </p>
          <p>
            When I take something on, I get into the details. I enjoy figuring
            out the problem, learning what’s needed, and seeing it through
            carefully. I put a lot of myself into what I build, whether it’s a
            small practical fix or a system with several parts to bring
            together.
          </p>
          <p>
            My experience spans robotics, autonomous systems, microcontroller
            development, and web applications. I’ve worked with multiple
            international clients on a variety of projects, bringing together
            hardware and software to solve practical problems.
          </p>
          <p>
            Away from work, I enjoy sports, hiking, and travelling. I also like
            tinkering with technology, trying things out, and figuring out how
            they work.
          </p>
          <h3 class="about-services-title">How I can help</h3>
          <dl class="about-services">
            <div>
              <dt>Smart homes &amp; integrations</dt>
              <dd>
                Custom features and connected systems, bringing the electronics
                and software together.
              </dd>
            </div>
            <div>
              <dt>Websites &amp; web applications</dt>
              <dd>
                Company websites and custom browser-based tools built around
                what you need.
              </dd>
            </div>
            <div>
              <dt>Existing &amp; legacy systems</dt>
              <dd>
                Understanding existing setups, troubleshooting problems, and
                keeping them running.
              </dd>
            </div>
            <div>
              <dt>IT support</dt>
              <dd>
                Practical technical help for local businesses, from everyday
                issues to connecting their systems.
              </dd>
            </div>
          </dl>
          <p class="about-availability">
            I’m open to smaller projects and IT support by arrangement.
          </p>
          <div class="about-links" aria-label="Contact and profiles">
            <a href="mailto:krispihlak56@gmail.com" class="text-link">
              krispihlak56@gmail.com <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://www.linkedin.com/in/kris-pihlak-3096a9249/"
              class="text-link"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section
        id="experience"
        class="portfolio-section"
        aria-labelledby="experience-title"
      >
        <div class="section-intro">
          <p class="eyebrow">02 / Background</p>
          <h2 id="experience-title">Experience &amp; education</h2>
          <p>The work and studies behind what I build.</p>
        </div>
        <div>
          <div
            v-for="group in backgroundGroups"
            :key="group.title"
            class="background-group"
          >
            <h3>{{ group.title }}</h3>
            <article
              v-for="entry in group.entries"
              :key="entry.organisation"
              class="background-entry"
            >
              <h4>{{ entry.title }}</h4>
              <p class="background-meta">
                {{ entry.organisation }} ·
                <span class="background-period">{{ entry.period }}</span>
              </p>
              <p v-if="entry.description" class="background-description">
                {{ entry.description }}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section
        id="projects"
        class="portfolio-section"
        aria-labelledby="projects-title"
      >
        <div class="section-intro">
          <p class="eyebrow">03 / Projects</p>
          <h2 id="projects-title">Selected work</h2>
          <p>
            A few things I’ve built across hardware, interfaces, and developer
            tools.
          </p>
        </div>
        <div class="project-list">
          <article
            v-for="project in projects"
            :key="project.name"
            class="project-entry"
          >
            <p class="project-category">
              {{ project.category }} ·
              <time :datetime="String(project.year)">{{ project.year }}</time><template
                v-if="project.endYear"
                >–<time :datetime="String(project.endYear)">{{ project.endYear }}</time></template
              >
            </p>
            <h3>{{ project.name }}</h3>
            <p
              v-for="paragraph in project.description"
              :key="paragraph"
              class="project-description"
            >
              {{ paragraph }}
            </p>
            <ul
              class="project-technologies"
              :aria-label="`${project.name} technologies`"
            >
              <li v-for="technology in project.technologies" :key="technology">
                {{ technology }}
              </li>
            </ul>
            <div v-if="project.links.length" class="project-links">
              <a
                v-for="link in project.links"
                :key="link.url"
                :href="link.url"
                class="text-link"
              >
                {{ link.label }} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <a
            class="all-projects text-link"
            href="https://github.com/KrisPihlak?tab=repositories"
          >
            More on GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section
        id="contact"
        class="portfolio-section"
        aria-labelledby="contact-title"
      >
        <div class="section-intro">
          <p class="eyebrow">04 / Contact</p>
          <h2 id="contact-title">Get in touch</h2>
          <p>Have a question or a project in mind? Send a note.</p>
        </div>
        <ContactForm />
      </section>

      <footer class="site-footer">
        <span class="footer-name">Kris Pihlak</span>
        <a href="#top" class="text-link"
          >Back to top <span aria-hidden="true">↑</span></a
        >
      </footer>
    </main>
  </div>
</template>
