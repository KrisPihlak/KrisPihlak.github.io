// Old emails point to the portfolio domain. Opening this page never approves a request.
const target = new URL(
  '/api/credits/approve',
  'https://snowbonanza.krismas.dev',
)
target.search = window.location.search
window.location.replace(target.href)
