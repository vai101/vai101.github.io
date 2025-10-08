const GITHUB_USERNAME = 'vai101'; // <-- Make sure this is your username!
// -----------------------------

// Mobile Menu Toggle
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// GitHub Projects Fetching
const projectsContainer = document.getElementById('github-projects');
const loader = document.getElementById('loader');

async function fetchGithubProjects() {
    try {
        const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&direction=desc`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const repos = await response.json();
        
        if (loader) {
            loader.style.display = 'none'; // Hide loader
        }
        
        // Display up to 6 most recent projects
        repos.slice(0, 6).forEach(repo => {
            const projectCard = `
                <div class="project-card glass-effect p-6 rounded-lg flex flex-col justify-between">
                    <div>
                        <div class="flex justify-between items-start mb-4">
                            <h3 class="font-bold text-xl text-white">${repo.name}</h3>
                            <span class="bg-sky-500 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full">${repo.language || 'Code'}</span>
                        </div>
                        <p class="text-gray-300 text-sm mb-4">${repo.description || 'No description available.'}</p>
                    </div>
                    <a href="${repo.html_url}" target="_blank" class="inline-flex items-center font-semibold text-sky-400 hover:text-sky-300 transition-colors mt-auto">
                        View on GitHub <i class="fas fa-arrow-right ml-2"></i>
                    </a>
                </div>
            `;
            if (projectsContainer) {
                projectsContainer.innerHTML += projectCard;
            }
        });

    } catch (error) {
        console.error("Could not fetch GitHub projects:", error);
        if(loader) {
            loader.innerHTML = '<p class="text-red-400">Failed to load projects. Please check the username in the script.</p>';
        }
    }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const href = this.getAttribute('href');

        // *** THIS IS THE FIX ***
        // We check if the href is more than just a "#" before trying to scroll.
        if (href && href.length > 1) {
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }

        // Close mobile menu on link click
        if (!mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
        }
    });
});

// Run the function to fetch projects when the page loads
fetchGithubProjects();