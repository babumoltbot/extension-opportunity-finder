// Extension Opportunity Finder
// Uses web search to find low-rated, high-review extension opportunities

const https = require('https');

const opportunityCategories = [
  { name: 'LinkedIn Tools', search: 'LinkedIn Chrome extension low rating complaints' },
  { name: 'Twitter Tools', search: 'Twitter Chrome extension problems issues' },
  { name: 'PDF Tools', search: 'PDF Chrome extension complaints 1 star' },
  { name: 'Video Downloader', search: 'video downloader Chrome extension not working' },
  { name: 'Screenshot Tools', search: 'screenshot Chrome extension problems reviews' },
  { name: 'Email Tools', search: 'email Chrome extension complaints alternatives' },
  { name: 'Calendar Tools', search: 'calendar Chrome extension issues requests' },
  { name: 'Developer Tools', search: 'developer Chrome extension complaints GitHub' },
];

console.log(`
🎯 Chrome Extension Opportunity Finder

Search categories to investigate:
${opportunityCategories.map((o, i) => `${i+1}. ${o.name}`).join('\n')}

Next steps:
1. Search for each category above
2. Look for patterns in complaints
3. Find common requests/features users want
4. Build a better alternative
`);

fs.writeFileSync('opportunity_categories.json', JSON.stringify(opportunityCategories, null, 2));
