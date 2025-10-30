document.addEventListener('DOMContentLoaded', () => {
    // 1. Interactive Navigation (Show/Hide Sections)
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section');

    // Function to handle showing the correct content
    const navigateToSection = (targetId) => {
        sections.forEach(section => {
            section.classList.add('hidden');
        });

        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.classList.remove('hidden');
        }

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === targetId) {
                link.classList.add('active');
            }
        });
    };

    const initialHash = window.location.hash || '#home';
    navigateToSection(initialHash);

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            navigateToSection(targetId);
            if (window.innerWidth <= 768) {
                document.getElementById('main-nav').classList.remove('show');
            }
        });
    });

    // 2. Mobile Menu Toggle (Add this block if not already in your final CSS)
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mainNav = document.getElementById('main-nav');

    mobileMenuBtn.addEventListener('click', () => {
        mainNav.classList.toggle('show');
    });

    // 3. Simple Search Feature (Client-Side Simulation)
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    const stories = [
        { title: "The Geometry of Dreams", tags: ["fantasy", "elegant", "dreams"], date: "Dec 12, 2024" },
        { title: "Silicon & Soul: A Modern Dilemma", tags: ["sci-fi", "innovative", "essay"], date: "Dec 10, 2024" },
        { title: "Whispers from the Fjord", tags: ["short-story", "calm", "nature"], date: "Dec 08, 2024" },
        { title: "The Blue Light Effect", tags: ["philosophy", "calm", "light"], date: "Dec 05, 2024" }
    ];

    searchInput.addEventListener('keyup', (e) => {
        const query = e.target.value.toLowerCase().trim();
        searchResults.innerHTML = ''; 

        if (query.length < 2) {
            searchResults.innerHTML = '<p>Start typing to illuminate the search results...</p>';
            return;
        }

        const results = stories.filter(story => 
            story.title.toLowerCase().includes(query) || 
            story.tags.some(tag => tag.includes(query))
        );

        if (results.length > 0) {
            results.forEach(story => {
                const resultItem = document.createElement('article');
                resultItem.classList.add('post-card'); 
                resultItem.innerHTML = `
                    <h4>${story.title} <span style="font-size:0.8em; font-weight:300;">(${story.date})</span></h4>
                    <p class="post-meta">Keywords: ${story.tags.join(', ')}</p>
                    <a href="#" class="read-link">View Story →</a>
                `;
                searchResults.appendChild(resultItem);
            });
        } else {
            searchResults.innerHTML = '<p>No illuminating results found. Try broader keywords!</p>';
        }
    });

    // 4. Create Post/Form Submission (Placeholder)
    const createForm = document.getElementById('create-form');
    createForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Post Submitted! Your story is now part of the Archives of Light.');
        createForm.reset();
        navigateToSection('#posts'); 
    });

    // 5. Interactive Welcome Button
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.addEventListener('click', () => {
        navigateToSection('#posts');
    });
});