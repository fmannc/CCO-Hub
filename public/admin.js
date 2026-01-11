let authToken = null;
let contentData = null;

// Login functionality
document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('login-error');
    
    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            authToken = data.token;
            localStorage.setItem('adminToken', authToken);
            document.getElementById('login-screen').style.display = 'none';
            document.getElementById('admin-panel').style.display = 'block';
            loadContent();
        } else {
            errorDiv.textContent = data.error || 'Invalid password';
        }
    } catch (error) {
        errorDiv.textContent = 'Error connecting to server';
    }
});

// Check if already logged in
window.addEventListener('DOMContentLoaded', () => {
    const savedToken = localStorage.getItem('adminToken');
    if (savedToken) {
        authToken = savedToken;
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('admin-panel').style.display = 'block';
        loadContent();
    }
});

// Logout
document.getElementById('logout-btn').addEventListener('click', () => {
    authToken = null;
    localStorage.removeItem('adminToken');
    document.getElementById('login-screen').style.display = 'flex';
    document.getElementById('admin-panel').style.display = 'none';
    document.getElementById('password').value = '';
});

// Load content for editing
async function loadContent() {
    try {
        const response = await fetch('/api/content');
        contentData = await response.json();
        
        // Populate header fields
        document.getElementById('header-title').value = contentData.header.title;
        document.getElementById('header-subtitle').value = contentData.header.subtitle;
        
        // Render sections
        renderSections();
    } catch (error) {
        console.error('Error loading content:', error);
    }
}

// Render sections editor
function renderSections() {
    const container = document.getElementById('sections-container');
    container.innerHTML = '';
    
    const sectionIds = ['newcomers', 'knowledge-base-update', 'incidents', 'general-informations'];
    const sectionLabels = {
        'newcomers': 'Newcomers',
        'knowledge-base-update': 'Knowledge Base Update',
        'incidents': 'Incidents',
        'general-informations': 'General Informations'
    };
    
    sectionIds.forEach(sectionId => {
        const section = contentData.sections[sectionId];
        if (!section) return;
        
        const sectionDiv = document.createElement('div');
        sectionDiv.className = 'admin-section';
        sectionDiv.innerHTML = `
            <h2>${sectionLabels[sectionId] || sectionId}</h2>
            <div class="form-group">
                <label>Section Title</label>
                <input type="text" class="form-control section-title" data-section="${sectionId}" value="${section.title}">
            </div>
            <div class="section-cards" data-section="${sectionId}"></div>
        `;
        
        const cardsContainer = sectionDiv.querySelector('.section-cards');
        
        section.cards.forEach((card, cardIndex) => {
            cardsContainer.appendChild(createCardEditor(sectionId, cardIndex, card));
        });
        
        // Add card button
        const addCardBtn = document.createElement('button');
        addCardBtn.type = 'button';
        addCardBtn.className = 'btn btn-add';
        addCardBtn.textContent = 'Add Card';
        addCardBtn.onclick = () => {
            const newCard = {
                title: 'New Card',
                description: 'Card description',
                items: ['Item 1']
            };
            section.cards.push(newCard);
            cardsContainer.appendChild(createCardEditor(sectionId, section.cards.length - 1, newCard));
        };
        sectionDiv.appendChild(addCardBtn);
        
        container.appendChild(sectionDiv);
    });
}

// Create card editor
function createCardEditor(sectionId, cardIndex, card) {
    const cardDiv = document.createElement('div');
    cardDiv.className = 'card-editor';
    cardDiv.innerHTML = `
        <h3>Card ${cardIndex + 1}</h3>
        <div class="form-group">
            <label>Card Title</label>
            <input type="text" class="form-control card-title" 
                   data-section="${sectionId}" 
                   data-card="${cardIndex}" 
                   value="${card.title}">
        </div>
        <div class="form-group">
            <label>Card Description</label>
            <textarea class="form-control card-description" 
                      data-section="${sectionId}" 
                      data-card="${cardIndex}">${card.description}</textarea>
        </div>
        <div class="form-group">
            <label>Items</label>
            <div class="items-list" data-section="${sectionId}" data-card="${cardIndex}"></div>
        </div>
    `;
    
    const itemsList = cardDiv.querySelector('.items-list');
    card.items.forEach((item, itemIndex) => {
        itemsList.appendChild(createItemInput(sectionId, cardIndex, itemIndex, item));
    });
    
    const addItemBtn = document.createElement('button');
    addItemBtn.type = 'button';
    addItemBtn.className = 'btn btn-add';
    addItemBtn.textContent = 'Add Item';
    addItemBtn.onclick = () => {
        contentData.sections[sectionId].cards[cardIndex].items.push('New Item');
        itemsList.appendChild(createItemInput(sectionId, cardIndex, card.items.length - 1, 'New Item'));
    };
    itemsList.appendChild(addItemBtn);
    
    return cardDiv;
}

// Create item input
function createItemInput(sectionId, cardIndex, itemIndex, value) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'item-input';
    itemDiv.innerHTML = `
        <input type="text" class="form-control item-input-field" 
               data-section="${sectionId}" 
               data-card="${cardIndex}" 
               data-item="${itemIndex}" 
               value="${value}">
        <button type="button" class="btn btn-remove">Remove</button>
    `;
    
    const removeBtn = itemDiv.querySelector('.btn-remove');
    removeBtn.onclick = () => {
        contentData.sections[sectionId].cards[cardIndex].items.splice(itemIndex, 1);
        itemDiv.remove();
    };
    
    return itemDiv;
}

// Save content
document.getElementById('save-btn').addEventListener('click', async () => {
    // Update header
    contentData.header.title = document.getElementById('header-title').value;
    contentData.header.subtitle = document.getElementById('header-subtitle').value;
    
    // Update section titles
    document.querySelectorAll('.section-title').forEach(input => {
        const sectionId = input.dataset.section;
        contentData.sections[sectionId].title = input.value;
    });
    
    // Update cards
    document.querySelectorAll('.card-title').forEach(input => {
        const sectionId = input.dataset.section;
        const cardIndex = parseInt(input.dataset.card);
        contentData.sections[sectionId].cards[cardIndex].title = input.value;
    });
    
    document.querySelectorAll('.card-description').forEach(textarea => {
        const sectionId = textarea.dataset.section;
        const cardIndex = parseInt(textarea.dataset.card);
        contentData.sections[sectionId].cards[cardIndex].description = textarea.value;
    });
    
    // Update items
    document.querySelectorAll('.item-input-field').forEach(input => {
        const sectionId = input.dataset.section;
        const cardIndex = parseInt(input.dataset.card);
        const itemIndex = parseInt(input.dataset.item);
        contentData.sections[sectionId].cards[cardIndex].items[itemIndex] = input.value;
    });
    
    // Save to server
    try {
        const response = await fetch('/api/content', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify(contentData)
        });
        
        const data = await response.json();
        const messageDiv = document.getElementById('save-message');
        
        if (response.ok) {
            messageDiv.textContent = '✓ Changes saved successfully!';
            messageDiv.className = 'save-message success';
            setTimeout(() => {
                messageDiv.textContent = '';
                messageDiv.className = 'save-message';
            }, 3000);
        } else {
            messageDiv.textContent = '✗ Error: ' + (data.error || 'Failed to save');
            messageDiv.className = 'save-message error';
        }
    } catch (error) {
        const messageDiv = document.getElementById('save-message');
        messageDiv.textContent = '✗ Error connecting to server';
        messageDiv.className = 'save-message error';
    }
});

