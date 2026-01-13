// ====== BASE DE DATOS DE PRODUCTOS MALENITIS ======
// Archivo generado automáticamente desde el Panel de Administración
// Actualizado: 2026-01-13 15:30:00
// Versión: 2.0.0

// ====== PRODUCTOS ======
const productosMalenitis = [
    { 
        id: 1, 
        nombre: "TV Stick 4K con Magis", 
        precio: 30000, 
        imagen: "https://i.postimg.cc/5jXnzy72/992c9a0d.jpg", 
        descripcion: "Todo en un solo dispositivo - Streaming en 4K Ultra HD",
        destacado: true
    },
    { 
        id: 2, 
        nombre: "Auriculares Bluetooth M10 Pro", 
        precio: 10000, 
        imagen: "https://i.postimg.cc/MMTtdpzL/cd7246e5.jpg", 
        descripcion: "Banco de carga incluido - Alta fidelidad de sonido",
        destacado: true
    },
    { 
        id: 3, 
        nombre: "Reloj Smartwatch Premium", 
        precio: 25000, 
        imagen: "https://i.postimg.cc/MXgtmwND/b7c6d8fa.jpg", 
        descripcion: "Responde mensajes sin celular - Monitor de salud",
        destacado: true
    },
    { 
        id: 4, 
        nombre: "TV Stick Watch Onn Pro", 
        precio: 35000, 
        imagen: "https://i.postimg.cc/mhP89kXk/67fe3df5.jpg", 
        descripcion: "Potencia máxima - Compatibilidad total"
    },
    { 
        id: 5, 
        nombre: "Auriculares Samsung Buds Pro", 
        precio: 25000, 
        imagen: "https://i.postimg.cc/LJ2tx8Tf/1f6e1b74.jpg", 
        descripcion: "Sonido envolvente - Cancelación de ruido activa"
    },
    { 
        id: 6, 
        nombre: "TV Stick Pack Emprendedor", 
        precio: 250000, 
        imagen: "https://i.postimg.cc/5jXnzy72/992c9a0d.jpg", 
        descripcion: "Kit completo para negocio - 10 unidades premium"
    }
];

// ====== TENDENCIAS ======
const tendenciasMalenitis = [
    {
        id: 1,
        titulo: "Bitcoin supera los $100k",
        descripcion: "Análisis técnico y predicciones para las principales criptomonedas en 2025.",
        categoria: "crypto",
        enlace: "https://coinmarketcap.com/",
        etiqueta: "TENDENCIA"
    },
    {
        id: 2,
        titulo: "Nuevas herramientas de IA gratuitas",
        descripcion: "10 herramientas de inteligencia artificial que potenciarán tu negocio sin costo.",
        categoria: "ia",
        enlace: "https://www.futurepedia.io/",
        etiqueta: "NUEVO"
    }
];

// ====== FUNCIONES PRINCIPALES ======

// 1. CARGAR PRODUCTOS EN LA TIENDA
function cargarProductosEnTienda() {
    const grid = document.getElementById('productos-grid');
    if (!grid) return;
    
    let html = '';
    
    productosMalenitis.forEach(producto => {
        html += `
            <div class="producto" data-product-id="${producto.id}" data-product-name="${producto.nombre}">
                ${producto.destacado ? '<div class="destacado-tag">🔥 DESTACADO</div>' : ''}
                <div class="producto-img">
                    <img src="${producto.imagen}" alt="${producto.nombre}" 
                         onerror="this.src='https://images.unsplash.com/photo-1556656793-08538906a9f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'">
                </div>
                <h3 class="producto-titulo">${producto.nombre}</h3>
                <p class="producto-descripcion">${producto.descripcion}</p>
                <div class="producto-precio">$${producto.precio.toLocaleString('es-AR')}</div>
                <div class="producto-controls">
                    <input type="number" class="cantidad-input" id="cantidad-${producto.id}" value="1" min="1" max="99">
                    <button class="btn-agregar" onclick="agregarAlCarrito(${producto.id})">
                        <i class="fas fa-cart-plus"></i> AGREGAR
                    </button>
                </div>
            </div>
        `;
    });
    
    grid.innerHTML = html;
    
    // Configurar tracking de productos
    setTimeout(() => {
        document.querySelectorAll('.producto').forEach((producto, index) => {
            producto.addEventListener('click', function(e) {
                if (!e.target.closest('.btn-agregar') && !e.target.closest('.cantidad-input')) {
                    const productId = this.getAttribute('data-product-id');
                    const productName = this.getAttribute('data-product-name');
                    const product = productosMalenitis.find(p => p.id == productId);
                    
                    if (product) {
                        // Trackeo de vista de producto individual
                        gtag('event', 'view_item', {
                            'items': [{
                                'item_id': productId,
                                'item_name': productName,
                                'price': product.precio,
                                'item_category': 'tecnologia'
                            }]
                        });
                    }
                }
            });
        });
    }, 500);
    
    // Actualizar contador
    const contador = document.getElementById('contador-productos');
    if (contador) {
        contador.textContent = `${productosMalenitis.length} productos`;
    }
}

// 2. CARGAR TENDENCIAS EN SIDEBAR
function cargarTendenciasEnTienda() {
    const content = document.getElementById('trends-content');
    if (!content) return;
    
    let html = '';
    
    tendenciasMalenitis.forEach(trend => {
        const categoriaColor = {
            'crypto': 'crypto',
            'ia': 'ia',
            'tech': 'tech',
            'gaming': 'gaming',
            'finanzas': 'finanzas'
        }[trend.categoria] || 'crypto';
        
        html += `
            <div class="trend-item">
                <span class="trend-category ${categoriaColor}">${trend.categoria.toUpperCase()}</span>
                <h3 class="trend-title">${trend.titulo}</h3>
                <p class="trend-description">${trend.descripcion}</p>
                <a href="${trend.enlace}" class="trend-link" target="_blank">
                    Ver más <i class="fas fa-arrow-right"></i>
                </a>
                <div style="display: flex; justify-content: space-between; margin-top: 15px; font-size: 0.8rem; color: #888;">
                    <span style="color: #FF416C; font-weight: 600;">
                        <i class="fas fa-bolt"></i> ${trend.etiqueta}
                    </span>
                </div>
            </div>
        `;
    });
    
    content.innerHTML = html;
    
    // Si no hay resultados
    if (tendenciasMalenitis.length === 0) {
        content.innerHTML = `
            <div style="text-align: center; padding: 40px 20px; color: #888;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 15px;"></i>
                <h3>No hay tendencias en esta categoría</h3>
                <p>Pronto agregaremos más contenido.</p>
            </div>
        `;
    }
}

// 3. FUNCIÓN DE FILTRADO DE TENDENCIAS
window.filtrarTendencias = function(categoria) {
    const content = document.getElementById('trends-content');
    const tabs = document.querySelectorAll('.tab-btn');
    
    if (!content || !tabs.length) return;
    
    // Actualizar pestañas activas
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filtrar tendencias
    let tendenciasFiltradas = tendenciasMalenitis;
    if (categoria !== 'todos') {
        tendenciasFiltradas = tendenciasMalenitis.filter(t => t.categoria === categoria);
    }
    
    // Mostrar tendencias
    content.innerHTML = '';
    tendenciasFiltradas.forEach(trend => {
        const categoriaColor = {
            'crypto': 'crypto',
            'ia': 'ia',
            'tech': 'tech',
            'gaming': 'gaming',
            'finanzas': 'finanzas'
        }[trend.categoria] || 'crypto';
        
        content.innerHTML += `
            <div class="trend-item">
                <span class="trend-category ${categoriaColor}">${trend.categoria.toUpperCase()}</span>
                <h3 class="trend-title">${trend.titulo}</h3>
                <p class="trend-description">${trend.descripcion}</p>
                <a href="${trend.enlace}" class="trend-link" target="_blank">
                    Ver más <i class="fas fa-arrow-right"></i>
                </a>
                <div style="display: flex; justify-content: space-between; margin-top: 15px; font-size: 0.8rem; color: #888;">
                    <span style="color: #FF416C; font-weight: 600;">
                        <i class="fas fa-bolt"></i> ${trend.etiqueta}
                    </span>
                </div>
            </div>
        `;
    });
    
    // Si no hay resultados
    if (tendenciasFiltradas.length === 0) {
        content.innerHTML = `
            <div style="text-align: center; padding: 40px 20px; color: #888;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 15px;"></i>
                <h3>No hay tendencias en esta categoría</h3>
                <p>Pronto agregaremos más contenido.</p>
            </div>
        `;
    }
};

// ====== INICIALIZACIÓN ======
document.addEventListener('DOMContentLoaded', function() {
    // Cargar productos
    cargarProductosEnTienda();
    
    // Cargar tendencias
    cargarTendenciasEnTienda();
    
    console.log('✅ Malenitis - Datos cargados desde archivo externo');
    console.log(`📊 Productos: ${productosMalenitis.length}`);
    console.log(`📈 Tendencias: ${tendenciasMalenitis.length}`);
});

// También funciona si el DOM ya está cargado
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    cargarProductosEnTienda();
    cargarTendenciasEnTienda();
}

// Exportar variables globales para compatibilidad
window.productosMalenitis = productosMalenitis;
window.tendenciasMalenitis = tendenciasMalenitis;
window.cargarProductosEnTienda = cargarProductosEnTienda;
window.cargarTendenciasEnTienda = cargarTendenciasEnTienda;