// Productos de la tienda con imágenes
const products = [
    // Herramientas
    {
        id: 1,
        name: 'Juego de Desarmadores de Precisión',
        description: '6 piezas con puntas intercambiables: #1, #0, 3.0mm, 2.4mm, 2.0mm, 1.4mm',
        price: 149,
        category: 'herramientas',
        icon: 'fa-screwdriver-wrench',
        image: 'Juego de desarmadores.jpeg',
        badge: 'Más vendido'
    },
    {
        id: 3,
        name: 'Kit de Pinzas de Precisión',
        description: '4 pinzas profesionales para electrónica',
        price: 189,
        category: 'herramientas',
        icon: 'fa-tools',
        image: 'Kit pinzas de presicion.jpeg',
        badge: 'Profesional'
    },
    // Cables y Adaptadores
    {
        id: 4,
        name: 'Cable para Micrófono Profesional',
        description: 'Jack hembra Canon a Plug macho 6.3mm mono, 6 metros',
        price: 299,
        category: 'cables',
        icon: 'fa-microphone',
        image: 'Cable para microfono.jpeg',
        badge: 'Profesional'
    },
    {
        id: 5,
        name: 'Cable para Guitarra',
        description: 'Plug 1/4" 6.3mm mono, 1.8 metros, profesional',
        price: 159,
        category: 'cables',
        icon: 'fa-guitar',
        image: 'Cable para guitarra.jpeg',
        badge: ''
    },
    {
        id: 6,
        name: 'Cable UTP Cat6',
        description: 'Cable de red parcheo azul, 10 metros, para Ethernet',
        price: 189,
        category: 'cables',
        icon: 'fa-network-wired',
        image: 'Cable UTP.jpeg',
        badge: '10m'
    },
    {
        id: 7,
        name: 'Adaptador USB 2.0 A USB Tipo C',
        description: 'Adaptador de USB macho a USB Tipo C hembra',
        price: 89,
        category: 'cables',
        icon: 'fa-usb',
        image: 'Adaptador USB 2.0 A USB Tipo C.jpeg',
        badge: ''
    },
    // Componentes
    {
        id: 8,
        name: 'Cargador Universal Laptop',
        description: '65W, 10 puntas intercambiables, 19V',
        price: 450,
        category: 'componentes',
        icon: 'fa-laptop',
        image: 'Cargador Universal Laptop.jpeg',
        badge: 'Universal'
    },
    {
        id: 9,
        name: 'Eliminador de Pila 12V',
        description: 'Para radios y dispositivos portátiles',
        price: 180,
        category: 'componentes',
        icon: 'fa-plug',
        image: 'Eliminador de Pila.jpg',
        badge: ''
    },
    {
        id: 10,
        name: 'Luces LED',
        description: 'Tira de luces LED para proyectos electrónicos',
        price: 65,
        category: 'componentes',
        icon: 'fa-lightbulb',
        image: 'Luces led.jpeg',
        badge: ''
    },
    {
        id: 11,
        name: 'Tarjeta de Pruebas',
        description: 'Protoboard para pruebas de circuitos electrónicos',
        price: 95,
        category: 'componentes',
        icon: 'fa-microchip',
        image: 'Tarjeta de pruebas.jpeg',
        badge: ''
    },
    {
        id: 12,
        name: 'Switch 4 Puertos',
        description: 'Switch de red de 4 puertos 10/100 Mbps',
        price: 320,
        category: 'componentes',
        icon: 'fa-network-wired',
        image: '4 switch.jpeg',
        badge: ''
    },
    // Audio
    {
        id: 13,
        name: 'Cargador de celular',
        description: 'Cancelación de ruido, 30 horas de batería',
        price: 1299,
        category: 'audio',
        icon: 'fa-headphones',
        image: 'Cargador USB-Micro USB.jpeg',
        badge: 'Premium'
    },
    {
        id: 14,
        name: 'Estaño para Soldar',
        description: '20W, resistente al agua, 10hrs de batería',
        price: 799,
        category: 'audio',
        icon: 'fa-volume-up',
        image: '',
        badge: 'Oferta'
    },
    // Reparación
    {
        id: 15,
        name: 'Kit de Herramientas para Reparación',
        description: 'Destornilladores, pinzas y multímetro',
        price: 350,
        category: 'reparacion',
        icon: 'fa-tools',
        image: 'Kit de Herramientas.jpeg',
        badge: 'Kit completo'
    },
    {
        id: 16,
        name: 'Cautín Profesional',
        description: '60W, temperatura regulable',
        price: 420,
        category: 'reparacion',
        icon: 'fa-fire',
        image: 'Cautin.jpeg',
        badge: 'Profesional'
    },
    {
        id: 17,
        name: 'Multímetro Digital',
        description: 'Para diagnóstico de circuitos',
        price: 280,
        category: 'reparacion',
        icon: 'fa-chart-line',
        image: 'Multimetro Digital.jpeg',
        badge: ''
    },
    {
        id: 18,
        name: 'Cinta de Aislar',
        description: 'Cinta aislante negra para reparaciones eléctricas',
        price: 25,
        category: 'reparacion',
        icon: 'fa-tape',
        image: 'Cinta de aislar.jpeg',
        badge: ''
    }
];

// Elementos DOM
const splashScreen = document.getElementById('splashScreen');
const mainStore = document.getElementById('mainStore');
const exploreBtn = document.getElementById('exploreBtn');
const productsGrid = document.getElementById('productsGrid');
const categoryBtns = document.querySelectorAll('.category-btn');

// Inicializar tienda
function initStore() {
    displayProducts('all');
}

// Mostrar productos con imágenes
function displayProducts(category) {
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
    
    productsGrid.innerHTML = filteredProducts.map(product => {
        // Determinar si hay imagen
        const hasImage = product.image && product.image.trim() !== '';
        
        return `
        <div class="product-card" data-category="${product.category}">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            <div class="product-image-container">
                ${hasImage ? 
                    `<img src="${product.image}" alt="${product.name}" class="product-image" 
                         onerror="this.style.display='none'; this.parentElement.querySelector('.product-icon').style.display='flex';">` : 
                    ''
                }
                <div class="product-icon" style="${!hasImage ? 'display: flex;' : 'display: none;'}">
                    <i class="fas ${product.icon}"></i>
                </div>
            </div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <div class="product-actions">
                <a href="tel:2225838768" class="btn-view">
                    <i class="fas fa-phone-alt"></i> Consultar
                </a>
            </div>
        </div>
    `}).join('');
}

// Event Listeners
exploreBtn.addEventListener('click', function() {
    splashScreen.style.opacity = '0';
    setTimeout(() => {
        splashScreen.style.display = 'none';
        mainStore.style.display = 'block';
        initStore();
    }, 500);
});

// Filtros de categoría
categoryBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        categoryBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        displayProducts(this.dataset.category);
    });
});