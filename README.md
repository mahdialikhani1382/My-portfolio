# Personal Portfolio

Static site: index.html, style.css, script.js. No build step, no server code.

## Before publishing
1. Put your photo at assets/profile.jpg
2. Replace "Your Name", you@example.com, your-username and the URL
   https://your-username.github.io/ in index.html, robots.txt, sitemap.xml
3. Fill in real project links, education and experience

## Deploy on GitHub Pages (free, HTTPS)
1. Create a public repo named <mahdialikhani1382>.github.io
2. Upload all files (index.html at the repo root)
3. Settings > Pages > Source: Deploy from branch > main / root
4. Site goes live at https://<mahdialikhani1382>.github.io/ in a minute or two
5. Turn on two-factor authentication for your GitHub account

## Appear in Google
1. Open https://search.google.com/search-console and add your URL
2. Verify ownership (HTML tag method: paste the tag into <head>)
3. Submit sitemap.xml, then request indexing for the home page
Indexing takes days to weeks. Ranking for your own name depends on
how unique it is; links from your GitHub and LinkedIn profiles help.

## Working contact form (optional)
Create a form at formspree.io, then in script.js replace the mailto
block with a fetch() POST to your Formspree URL, and add
https://formspree.io to connect-src in the CSP meta tag.
