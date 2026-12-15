<script setup lang="ts">
import { games } from '../data/games'
</script>

<template>
  <main class="app games-page">
    <nav class="page-nav" aria-label="Breadcrumb">
      <a href="/">Kris Pihlak</a><span aria-hidden="true">/</span
      ><span aria-current="page">Slot games</span>
    </nav>
    <header class="hero">
      <p class="eyebrow">Projects / Games &amp; engineering</p>
      <h1>Slot games</h1>
      <p class="intro">
        Play the games. Explore the engines, mathematics, and online systems
        behind them. Each project has its own creator, code, and home on
        krismas.dev.
      </p>
      <p class="play-note">These games use play money.</p>
    </header>
    <section class="section" aria-labelledby="games-title">
      <div class="section-heading">
        <p class="eyebrow">The collection</p>
        <h2 id="games-title">Choose a game</h2>
      </div>
      <div class="game-list">
        <article
          v-for="game in games"
          :key="game.playUrl"
          class="card game-card"
        >
          <div class="project-art">
            <img
              :src="game.image"
              :alt="game.imageAlt"
              width="1200"
              height="675"
              loading="lazy"
            />
            <span class="art-title" aria-hidden="true">{{ game.name }}</span>
          </div>
          <div class="project-copy">
            <p class="game-author">By {{ game.author }}</p>
            <h3>{{ game.name }}</h3>
            <p>{{ game.description }}</p>
            <ul class="game-highlights">
              <li v-for="highlight in game.highlights" :key="highlight">
                {{ highlight }}
              </li>
            </ul>
            <ul class="technology-list" aria-label="Technologies">
              <li v-for="technology in game.technologies" :key="technology">
                {{ technology }}
              </li>
            </ul>
            <div class="actions game-actions">
              <a :href="game.playUrl" class="button primary"
                >Play {{ game.name }} <span aria-hidden="true">↗</span></a
              >
              <a
                v-if="game.sourceUrl"
                :href="game.sourceUrl"
                class="button secondary"
                >Source on GitHub</a
              >
            </div>
          </div>
        </article>
      </div>
    </section>
    <footer class="page-footer">
      <a href="/#projects">← Back to all projects</a>
    </footer>
  </main>
</template>
