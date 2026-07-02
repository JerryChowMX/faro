/**
 * Faro — Core State Manager & Database
 * Coordinates catalog, cart, transactions, B2B credit lines, theme changes,
 * and live-syncing across multiple browser windows / iframes.
 */

(function () {
  // --- DEFAULT DATA ---
  const DEFAULT_CATALOG = [
    { id: 1, name: 'Cemento Tolteca CPC 30R 50 kg', sub: 'Saco · gris', sku: 'CEM-50', retail: 215.00, mayoreo: 192.00, stock: 64 },
    { id: 2, name: 'Clavo para madera 2 pulgadas', sub: 'Granel · por kg', sku: 'CLA-2', retail: 38.50, mayoreo: 31.00, stock: 120 },
    { id: 3, name: 'Varilla corrugada 3/8" · 12 m', sub: 'Pieza', sku: 'VAR-38', retail: 168.00, mayoreo: 149.00, stock: 38 },
    { id: 4, name: 'Pintura vinílica blanca 19 L', sub: 'Cubeta · interior', sku: 'PIN-19', retail: 1240.00, mayoreo: 1095.00, stock: 12 },
    { id: 5, name: 'Tubo PVC hidráulico 1" · 6 m', sub: 'Pieza', sku: 'PVC-1', retail: 89.00, mayoreo: 76.00, stock: 50 },
    { id: 6, name: 'Cinta de aislar 19 mm negra', sub: 'Pieza', sku: 'CIN-19', retail: 18.50, mayoreo: 14.00, stock: 200 },
    { id: 7, name: 'Disco de corte 7" para metal', sub: 'Pieza', sku: 'DIS-7', retail: 32.00, mayoreo: 26.00, stock: 85 },
    { id: 8, name: 'Taquete de expansión 1/4"', sub: 'Granel · por pieza', sku: 'TAQ-14', retail: 2.50, mayoreo: 1.80, stock: 999 },
    { id: 9, name: 'Silicón transparente 280 ml', sub: 'Cartucho', sku: 'SIL-280', retail: 64.00, mayoreo: 52.00, stock: 40 },
    { id: 10, name: 'Cemento blanco premium 25 kg', sub: 'Saco', sku: 'CEM-B25', retail: 198.00, mayoreo: 175.00, stock: 22 },
    { id: 11, name: 'Llave Stillson 14 pulgadas', sub: 'Pieza', sku: 'LLA-14', retail: 385.00, mayoreo: 330.00, stock: 9 },
    { id: 12, name: 'Lija de agua grano 220', sub: 'Pliego', sku: 'LIJ-220', retail: 9.50, mayoreo: 7.00, stock: 150 },
  ];

  const DEFAULT_CLIENT = {
    name: 'Constructora Saltillo S.A. de C.V.',
    rfc: 'CSA-040712-9K3',
    contact: 'Ing. Marisol Treviño',
    tier: 'Tarifa mayoreo · Nivel 2',
    creditLine: 250000.00,
    creditUsed: 67600.00,
  };

  const DEFAULT_TRANSACTIONS = [
    { ticket: '8241', time: '13:02', items: 2, total: 325.50, method: 'efectivo' },
    { ticket: '8240', time: '12:45', items: 18, total: 4620.00, method: 'tarjeta' },
    { ticket: '8239', time: '11:15', items: 5, total: 9800.00, method: 'transferencia' },
    { ticket: '8238', time: '10:30', items: 12, total: 14230.50, method: 'credito' },
    { ticket: '8237', time: '09:12', items: 1, total: 89.00, method: 'efectivo' },
  ];

  const DEFAULT_ALERTS = [
    { id: 'alt-1', tag: 'Inventario', title: 'Cemento Tolteca bajo el mínimo', body: 'Quedan 64 sacos en stock. Sugiero pedir 120 sacos antes del fin de semana (ritmo de venta acelerado).', icon: 'package', accent: 'var(--warning)', iconBg: 'var(--warning-wash)', cta: 'Ver stock', ctaIcon: 'eye', actionUrl: 'inventario.html' },
    { id: 'alt-2', tag: 'Caja', title: 'Efectivo acumulado en caja 1', body: 'Se registran $18,200.00 en efectivo físico. Considera hacer un arqueo parcial para resguardo.', icon: 'coins', accent: 'var(--cognac)', iconBg: 'var(--cognac-wash)', cta: 'Hacer retiro', ctaIcon: 'banknote', actionUrl: '#' },
    { id: 'alt-3', tag: 'SAT / Compliance', title: '14 Facturas pendientes de emitir', body: 'Clientes solicitaron CFDI por QR hoy. Faro IA agrupó los tickets para envío en lote.', icon: 'file-text', accent: 'var(--pine)', iconBg: 'var(--pine-wash)', cta: 'Facturar lote', ctaIcon: 'check-square', actionUrl: 'mobile-factura.html' }
  ];

  // --- DATABASE HELPER ---
  const db = {
    get: (key, fallback) => {
      try {
        const val = localStorage.getItem('faro_' + key);
        return val ? JSON.parse(val) : fallback;
      } catch (e) {
        return fallback;
      }
    },
    set: (key, val) => {
      try {
        localStorage.setItem('faro_' + key, JSON.stringify(val));
      } catch (e) {}
    }
  };

  // --- INITIALIZE STORAGE IF EMPTY ---
  if (!localStorage.getItem('faro_catalog')) db.set('catalog', DEFAULT_CATALOG);
  if (!localStorage.getItem('faro_client')) db.set('client', DEFAULT_CLIENT);
  if (!localStorage.getItem('faro_transactions')) db.set('transactions', DEFAULT_TRANSACTIONS);
  if (!localStorage.getItem('faro_alerts')) db.set('alerts', DEFAULT_ALERTS);
  if (!localStorage.getItem('faro_cart')) db.set('cart', { mode: 'mostrador', items: [] });
  if (!localStorage.getItem('faro_theme')) db.set('theme', 'light');

  // --- SYNC CHANNEL ---
  const syncChannel = new BroadcastChannel('faro-sync');

  // --- FARO GLOBAL OBJECT ---
  window.Faro = {
    // Database accessors
    getCatalog: () => db.get('catalog', DEFAULT_CATALOG),
    setCatalog: (cat) => {
      db.set('catalog', cat);
      Faro.notify('catalog-updated');
    },
    getClient: () => db.get('client', DEFAULT_CLIENT),
    setClient: (cli) => {
      db.set('client', cli);
      Faro.notify('client-updated');
    },
    getTransactions: () => db.get('transactions', DEFAULT_TRANSACTIONS),
    setTransactions: (txs) => {
      db.set('transactions', txs);
      Faro.notify('transactions-updated');
    },
    getAlerts: () => db.get('alerts', DEFAULT_ALERTS),
    setAlerts: (al) => {
      db.set('alerts', al);
      Faro.notify('alerts-updated');
    },
    getCart: () => db.get('cart', { mode: 'mostrador', items: [] }),
    setCart: (cart) => {
      db.set('cart', cart);
      Faro.notify('cart-updated');
    },

    // Add item to cart
    addToCart: (productId, qty = 1) => {
      const cart = Faro.getCart();
      const existing = cart.items.find(i => i.id === productId);
      if (existing) {
        existing.qty += qty;
      } else {
        cart.items.push({ id: productId, qty });
      }
      Faro.setCart(cart);
    },

    // Remove or change qty
    updateCartQty: (productId, qty) => {
      const cart = Faro.getCart();
      if (qty <= 0) {
        cart.items = cart.items.filter(i => i.id !== productId);
      } else {
        const item = cart.items.find(i => i.id === productId);
        if (item) item.qty = qty;
      }
      Faro.setCart(cart);
    },

    clearCart: () => {
      const cart = Faro.getCart();
      cart.items = [];
      Faro.setCart(cart);
    },

    setCartMode: (mode) => {
      const cart = Faro.getCart();
      cart.mode = mode;
      Faro.setCart(cart);
    },

    // Checkout
    checkout: (paymentsList) => {
      const cart = Faro.getCart();
      if (!cart.items.length) return false;

      const catalog = Faro.getCatalog();
      const transactions = Faro.getTransactions();
      const client = Faro.getClient();

      // Calc total
      const isMay = cart.mode === 'mayoreo';
      let subtotal = 0;
      let totalItems = 0;

      cart.items.forEach(c => {
        const p = catalog.find(x => x.id === c.id);
        if (p) {
          const price = isMay ? p.mayoreo : p.retail;
          subtotal += price * c.qty;
          totalItems += c.qty;
          // Deduct inventory
          p.stock = Math.max(0, p.stock - c.qty);
        }
      });

      const total = subtotal * 1.16;

      // Handle credit logic
      let hasCreditPayment = false;
      let creditPaid = 0;
      paymentsList.forEach(p => {
        if (p.method === 'credito') {
          hasCreditPayment = true;
          creditPaid += p.amount;
        }
      });

      if (hasCreditPayment) {
        client.creditUsed = Math.min(client.creditLine, client.creditUsed + creditPaid);
        Faro.setClient(client);
      }

      // Add transaction
      const nextTicketNum = transactions.length > 0 ? (parseInt(transactions[0].ticket) + 1).toString() : '8242';
      const now = new Date();
      const timeStr = now.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', hour12: false });
      
      const newTx = {
        ticket: nextTicketNum,
        time: timeStr,
        items: totalItems,
        total: parseFloat(total.toFixed(2)),
        method: paymentsList.map(p => p.method).join(' + ') || 'efectivo'
      };

      transactions.unshift(newTx);
      Faro.setTransactions(transactions);
      Faro.setCatalog(catalog);
      Faro.clearCart();

      // Trigger checkout sync so screens like customer-display transition
      Faro.notify('checkout-completed', { ticket: nextTicketNum, total: total });
      return nextTicketNum;
    },

    // Broadcast mechanism
    notify: (event, data = {}) => {
      syncChannel.postMessage({ event, data });
      // Call local handlers
      if (Faro.handlers[event]) {
        Faro.handlers[event].forEach(cb => cb(data));
      }
    },

    handlers: {},
    on: (event, cb) => {
      if (!Faro.handlers[event]) Faro.handlers[event] = [];
      Faro.handlers[event].push(cb);
    },

    // Theme Management
    getTheme: () => db.get('theme', 'light'),
    setTheme: (theme) => {
      db.set('theme', theme);
      document.documentElement.setAttribute('data-theme', theme);
      Faro.notify('theme-updated', { theme });
    },

    // Formatter
    fmt: (val) => '$' + val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),

    // Real-time AI Query responses
    getAiResponse: (query) => {
      const q = query.toLowerCase();
      const catalog = Faro.getCatalog();
      const txs = Faro.getTransactions();
      
      if (q.includes('venta') || q.includes('cuánto') || q.includes('ganamos')) {
        const todaySum = txs.reduce((s, t) => s + t.total, 0);
        return `Hoy registramos **${Faro.fmt(todaySum)}** en ventas a lo largo de **${txs.length} transacciones**. Esto representa un **▲ +12%** comparado con el promedio de la semana pasada.`;
      }
      
      if (q.includes('inventario') || q.includes('stock') || q.includes('cemento') || q.includes('quedan')) {
        const lowStock = catalog.filter(p => p.stock <= 15);
        if (lowStock.length > 0) {
          return `Detecto **${lowStock.length} productos** con existencias críticas:\n` +
            lowStock.map(p => `• **${p.name}**: ${p.stock} unidades (${p.sku}).`).join('\n') +
            `\n\n*Recomendación de Faro IA*: Genera el pedido sugerido de cemento para evitar quiebre de stock el fin de semana.`;
        }
        return `El inventario se encuentra sano. El producto con menor existencia es **${catalog[0].name}** con ${catalog[0].stock} unidades.`;
      }
      
      if (q.includes('mayoreo') || q.includes('crédito') || q.includes('cliente') || q.includes('caja')) {
        const client = Faro.getClient();
        const available = client.creditLine - client.creditUsed;
        return `El cliente **${client.name}** tiene un límite de crédito de **${Faro.fmt(client.creditLine)}** con **${Faro.fmt(available)}** disponible (usado: **${Faro.fmt(client.creditUsed)}**). Su perfil está en Tarifa Mayoreo Nivel 2.`;
      }

      return `Faro IA analizó tu consulta. Para el día de hoy, sugiero vigilar la existencia de **Cemento Tolteca** (quedan 64 sacos) y emitir los **14 CFDI pendientes** de facturación automática para cerrar la jornada fiscal. ¿Te gustaría generar el pedido sugerido?`;
    }
  };

  // Sync state from channel
  syncChannel.onmessage = (e) => {
    const { event, data } = e.data;
    // Apply locally if applicable
    if (event === 'theme-updated') {
      document.documentElement.setAttribute('data-theme', data.theme);
    }
    // Fire callbacks
    if (Faro.handlers[event]) {
      Faro.handlers[event].forEach(cb => cb(data));
    }
  };

  // Initialize Theme on load
  document.addEventListener('DOMContentLoaded', () => {
    const theme = Faro.getTheme();
    document.documentElement.setAttribute('data-theme', theme);

    // Boot Lucide Icons if available
    if (window.lucide) {
      window.lucide.createIcons();
    }
  });
})();
