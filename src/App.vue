<script setup lang="ts">
import snowbonanzaImage from './assets/snowbonanza.jpg'
</script>

<template>
  <main class="app">
    <section class="hero">
      <p class="eyebrow">Software developer · designer · problem solver</p>
      <h1>Kris Pihlak</h1>
      <p class="intro">
        I build thoughtful digital experiences that blend clean design, strong
        engineering, and practical product thinking.
      </p>
      <div class="actions">
        <a href="#projects" class="button primary">View projects</a>
        <a href="#contact" class="button secondary">Get in touch</a>
      </div>
    </section>

    <section id="projects" class="section">
      <div class="section-heading">
        <p class="eyebrow">Featured work</p>
        <h2>Selected projects</h2>
      </div>
      <article class="card featured-project">
        <a
          href="/projektid/slotid/"
          class="project-art"
          aria-label="Explore slot games"
        >
          <img
            :src="snowbonanzaImage"
            alt="A snowy forest under the northern lights"
            width="1200"
            height="675"
          />
          <span class="art-title" aria-hidden="true">Slot games</span>
        </a>
        <div class="project-copy">
          <span class="tag">Games &amp; engineering</span>
          <h3>Slot games</h3>
          <p>
            A collection of playable projects exploring game engines,
            probability, animation, and persistent online systems. Meet the
            games and the people behind them.
          </p>
          <a href="/projektid/slotid/" class="button primary"
            >Explore the games <span aria-hidden="true">→</span></a
          >
        </div>
      </article>
    </section>

    <section class="section about">
      <div class="section-heading">
        <p class="eyebrow">About</p>
        <h2>Design-minded developer</h2>
      </div>
      <p>
        I enjoy creating products that feel intuitive, purposeful, and easy to
        trust. My work sits at the intersection of interface design, front-end
        development, and product strategy, with a focus on turning complex ideas
        into clear experiences.
      </p>
    </section>

    <section id="contact" class="section contact">
      <p class="eyebrow">Let’s connect</p>
      <h2>Find my work on GitHub.</h2>
      <a href="https://github.com/KrisPihlak" class="button primary"
        >KrisPihlak on GitHub</a
      >
    </section>
  </main>
</template>
