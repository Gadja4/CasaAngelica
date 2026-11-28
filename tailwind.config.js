// Tailwind build config (replaces the cdn.tailwindcss.com runtime).
// Rebuild after changing classes in index.html:
//   npx tailwindcss@3.4.17 -i src/tailwind.css -o assets/site.css --minify
// then change the ?v= number on the site.css <link> in index.html.
module.exports = {
    content: ['./index.html'],
    // classes only added from JavaScript
    safelist: ['hidden', 'text-right'],
    theme: {
        extend: {
            colors: {
                'lake-blue': '#1e3a47',
                'lake-blue-light': '#2a4d5e',
                'olive-green': '#6b7a62',
                'warm-white': '#fdfcf9',
                'stone-light': '#e8e5df',
                'gold-accent': '#c9a875',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Cormorant Garamond', 'serif'],
            },
            boxShadow: {
                premium: '0 10px 30px -10px rgba(0, 0, 0, 0.08)',
            },
        },
    },
};
