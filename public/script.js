// Load content from API
async function loadContent() {
    try {
        const response = await fetch('/api/content');
        const data = await response.json();
        
        // Update header
        document.getElementById('header-title').textContent = data.header.title;
        document.getElementById('header-subtitle').textContent = data.header.subtitle;
        
        // Render sections
        const mainContent = document.getElementById('main-content');
        mainContent.innerHTML = '';
        
        const sectionIds = ['newcomers', 'knowledge-base-update', 'incidents', 'general-informations'];
        
        sectionIds.forEach((sectionId, index) => {
            const section = data.sections[sectionId];
            if (section) {
                const sectionElement = document.createElement('section');
                sectionElement.id = sectionId;
                sectionElement.className = 'section';
                
                const container = document.createElement('div');
                container.className = 'container';
                
                const title = document.createElement('h2');
                title.textContent = section.title;
                
                const grid = document.createElement('div');
                grid.className = 'content-grid';
                
                section.cards.forEach(card => {
                    const cardElement = document.createElement('div');
                    cardElement.className = 'card';
                    
                    const cardTitle = document.createElement('h3');
                    cardTitle.textContent = card.title;
                    
                    const cardDesc = document.createElement('p');
                    cardDesc.textContent = card.description;
                    
                    const cardList = document.createElement('ul');
                    card.items.forEach(item => {
                        const listItem = document.createElement('li');
                        listItem.textContent = item;
                        cardList.appendChild(listItem);
                    });
                    
                    cardElement.appendChild(cardTitle);
                    cardElement.appendChild(cardDesc);
                    cardElement.appendChild(cardList);
                    grid.appendChild(cardElement);
                });
                
                container.appendChild(title);
                container.appendChild(grid);
                sectionElement.appendChild(container);
                mainContent.appendChild(sectionElement);
            }
        });
        
        // Re-initialize animations
        initializeAnimations();
    } catch (error) {
        console.error('Error loading content:', error);
    }
}

// Smooth scroll enhancement
function initializeScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Highlight active navigation item on scroll
function initializeScrollHighlight() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.sticky-nav a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Add fade-in animation on scroll
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadContent();
    initializeScroll();
    initializeScrollHighlight();
});

