/* =====================================================================
   PROJECTS  -  THE ONLY FILE YOU NORMALLY NEED TO EDIT
   Single source of truth: index.html renders the cards from this list,
   and tools/sync-readme.js writes the README "Quick Links" from it.

   Fields:
     category  section the card goes in (first appearance sets section order)
     emoji     icon, or iconSvg: inner SVG markup on a 24x24 stroke canvas
     name      card title
     description  one or two short sentences
     stack     main language as a file extension, e.g. '.js' or '.py' (optional)
     featured  true = subtle highlight (optional, use sparingly)
     app       live URL, or null if download-only
     repo      GitHub URL, or null
   ===================================================================== */
window.PROJECTS = [
    // --- Games ---
    {
        category: 'Games',
        iconSvg: '<path d="M5 3c0 4 1 6 3 7"/><path d="M19 3c0 4-1 6-3 7"/><path d="M8 10h8l1 5-5 6-5-6z"/><path d="M10 14h.01"/><path d="M14 14h.01"/>',
        name: 'Väsenväktaren',
        description: 'A turn-based creature collection game built on Swedish folklore.',
        stack: '.js',
        featured: true,
        app: 'https://mattiasmilger.github.io/Vasenvaktaren/',
        repo: 'https://github.com/MattiasMilger/Vasenvaktaren'
    },

    // --- Learning ---
    {
        category: 'Learning',
        emoji: '💡',
        name: 'Flashcards',
        description: 'Study with spaced repetition. Imports decks from .txt and Anki exports.',
        stack: '.js',
        app: 'https://mattiasmilger.github.io/Web-Flashcards-by-Mattias/',
        repo: 'https://github.com/MattiasMilger/Web-Flashcards-by-Mattias'
    },
    {
        category: 'Learning',
        emoji: '📡',
        name: 'News Feed',
        description: 'An RSS reader that combines several sources per category, with search.',
        stack: '.js',
        app: 'https://mattiasmilger.github.io/Web-News-Feed-by-Mattias/',
        repo: 'https://github.com/MattiasMilger/Web-News-Feed-by-Mattias'
    },

    // --- IT ---
    {
        category: 'IT',
        emoji: '🔒',
        name: 'Password Generator',
        description: 'Strong passwords with set counts of digits, capitals and punctuation, plus a pronounceable mode.',
        stack: '.js',
        app: 'https://mattiasmilger.github.io/Web-Password-Generator-by-Mattias/',
        repo: 'https://github.com/MattiasMilger/Web-Password-Generator-by-Mattias'
    },
    {
        category: 'IT',
        emoji: '✏️',
        name: 'Image Editor',
        description: 'Annotate screenshots with arrows, boxes and text, and censor sensitive areas. Made for guides.',
        stack: '.js',
        app: 'https://mattiasmilger.github.io/Web-Image-Editor-by-Mattias/',
        repo: 'https://github.com/MattiasMilger/Web-Image-Editor-by-Mattias'
    },
    {
        category: 'IT',
        emoji: '⇋',
        name: 'Local Upload Server',
        description: 'Send files from your phone to your PC over Wi-Fi. Passcode protected, local network only.',
        stack: '.py',
        app: null,
        repo: 'https://github.com/MattiasMilger/Local-Upload-Server'
    },
    {
        category: 'IT',
        emoji: '🌐',
        name: 'Network Manager',
        description: 'An inventory of the hosts and servers in your home or lab network. Quick links to web interfaces.',
        stack: '.js',
        app: 'https://mattiasmilger.github.io/Web-Network-Manager-by-Mattias/',
        repo: 'https://github.com/MattiasMilger/Web-Network-Manager-by-Mattias'
    },

    // --- AI ---
    {
        category: 'AI',
        emoji: '∿',
        name: 'AI Portfolio Optimizer',
        description: 'Reads your stocks, fetches live prices and gets sell, buy and hold advice from Gemini.',
        stack: '.py',
        app: null,
        repo: 'https://github.com/MattiasMilger/AI-Portfolio-Optimizer'
    },

    // --- Creative ---
    {
        category: 'Creative',
        emoji: '♫',
        name: 'Reine M (Spotify)',
        description: 'My music artist page where I release original music.',
        app: 'https://open.spotify.com/artist/4ZPJozo56gnUzwzCw2lrrM',
        repo: null
    }
];
