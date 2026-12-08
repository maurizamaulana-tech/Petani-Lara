(() => {
    'use strict';
    const initialLoader = document.getElementById('siteLoader');
    const loaderStartedAt = performance.now();
    let loaderCompleted = false;
    function finishInitialLoader() {
        if (!initialLoader || loaderCompleted)
            return;
        loaderCompleted = true;
        const wait = Math.max(0, 650 - (performance.now() - loaderStartedAt));
        window.setTimeout(() => {
            initialLoader.classList.add('is-hidden');
            window.setTimeout(() => initialLoader.remove(), 480);
        }, wait);
    }
    if (initialLoader)
        window.setTimeout(finishInitialLoader, 2400);
    // Simpan URL skrip saat inisialisasi. document.currentScript hanya tersedia
    // ketika skrip pertama kali dieksekusi, bukan saat render ulang setelah interaksi.
    const SCRIPT_URL = (() => {
        const active = document.currentScript;
        if (active?.src)
            return active.src;
        const matching = Array.from(document.scripts).find(script => /\/assets\/js\/app\.js(?:[?#]|$)/.test(script.src));
        return matching?.src || new URL('assets/js/app.js', location.href).href;
    })();
    const ROOT = new URL('../../', SCRIPT_URL);
    const asset = (name) => new URL(`../img/${name}`, SCRIPT_URL).href;
    // Foto nyata beresolusi tinggi dari Pexels. CDN mengirim ukuran yang dioptimalkan
    // untuk layar web; avatar ilustrasi Figma tetap digunakan sebagai identitas petani demo.
    const pexels = (id, downloadName) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?cs=srgb&dl=${downloadName}.jpg&fm=jpg`;
    const img = {
        chili: pexels('36703922', 'pexels-elizabethcoded-36703922'), // 6000 x 4000
        rice: pexels('8289984', 'pexels-duc-anh-nguyen-63701176-8289984'), // 6240 x 4160
        grains: pexels('17502263', 'pexels-niferure-17502263'), // 4912 x 3264
        onion: pexels('7456550', 'pexels-kindelmedia-7456550'), // 5184 x 2920
        corn: pexels('30893345', 'pexels-bertellifotografia-30893345'), // 4480 x 6720
        farmer: pexels('33940374', 'pexels-ruyat-supriazi-2154700906-33940374'), // 4608 x 3072
        sacks: pexels('40305848', 'pexels-imam-efendi-2156414795-40305848'), // 5141 x 3289
        field: pexels('13313507', 'pexels-nazarfadillahs-13313507'), // 3456 x 5184
        profiles: {
            bambang: 'https://images.pexels.com/photos/41278962/pexels-photo-41278962.jpeg?auto=compress&cs=tinysrgb&w=720&h=720&fit=crop',
            joto: 'https://images.pexels.com/photos/32705892/pexels-photo-32705892.jpeg?auto=compress&cs=tinysrgb&w=720&h=720&fit=crop',
            siti: 'https://images.pexels.com/photos/20347119/pexels-photo-20347119.jpeg?auto=compress&cs=tinysrgb&w=720&h=720&fit=crop',
            suparno: 'https://images.pexels.com/photos/4975402/pexels-photo-4975402.jpeg?auto=compress&cs=tinysrgb&w=720&h=720&fit=crop',
            darto: 'https://images.pexels.com/photos/35605182/pexels-photo-35605182.jpeg?auto=compress&cs=tinysrgb&w=720&h=720&fit=crop'
        }
    };
    const seedProducts = [
        { id: 1, name: 'Beras / Gabah Padi', category: 'Padi', price: 8000, unit: 'kg', seller: 'Bambang Susnino', location: 'Jl. Bojongsoang', stock: 1450, harvest: '1,45 ton', rating: 4.9, image: img.rice, avatar: img.profiles.bambang, description: 'Hasil panen padi pilihan dari lahan petani Desa Tani Makmur. Dipanen dengan baik, disortir, dan siap dipesan langsung dari petani.', badge: 'Paling dicari', trend: '+41,7%', gallery: [img.grains, img.farmer, img.sacks, img.field] },
        { id: 2, name: 'Gabah Kering Panen', category: 'Padi', price: 9000, unit: 'kg', seller: 'Joto Wiroro', location: 'Jl. Gedebage', stock: 980, harvest: '980 kg', rating: 4.8, image: img.rice, avatar: img.profiles.joto, description: 'Gabah hasil panen terbaru yang dikeringkan dan disiapkan langsung oleh petani. Cocok untuk pembelian rumah tangga maupun usaha penggilingan.', badge: 'Panen terbaru', trend: '+8,3%', gallery: [img.grains, img.farmer, img.sacks, img.field] },
        { id: 3, name: 'Cabai Merah Keriting', category: 'Cabai', price: 32000, unit: 'kg', seller: 'Siti Aminah', location: 'Dusun Krajan', stock: 230, harvest: '230 kg', rating: 4.9, image: img.chili, avatar: '', description: 'Cabai merah segar dengan warna cerah dan tekstur baik. Cocok untuk kebutuhan rumah tangga, warung, dan usaha kuliner.', badge: 'Segar hari ini', trend: '+12,5%', gallery: [img.chili, img.farmer, img.field] },
        { id: 4, name: 'Bawang Merah', category: 'Bawang', price: 28000, unit: 'kg', seller: 'Pak Suparno', location: 'Jl. Raya Gondanglegi', stock: 380, harvest: '380 kg', rating: 4.7, image: img.onion, avatar: '', description: 'Bawang merah lokal pilihan dengan aroma kuat dan kualitas terjaga. Tersedia untuk kebutuhan dapur dan usaha kuliner.', badge: 'Stok tersedia', trend: '+4,2%', gallery: [img.onion, img.sacks, img.field] },
        { id: 5, name: 'Jagung Pipil', category: 'Jagung', price: 5500, unit: 'kg', seller: 'Darto Wijaya', location: 'Dusun Sumber', stock: 1200, harvest: '1,2 ton', rating: 4.8, image: img.corn, avatar: '', description: 'Jagung pipil hasil panen petani lokal. Tersedia untuk pembelian eceran maupun jumlah besar.', badge: 'Harga bersahabat', trend: '+2,1%', gallery: [img.corn, img.farmer, img.field] },
        { id: 6, name: 'Cabai Rawit', category: 'Cabai', price: 36000, unit: 'kg', seller: 'Siti Aminah', location: 'Dusun Krajan', stock: 120, harvest: '120 kg', rating: 4.8, image: img.chili, avatar: '', description: 'Cabai rawit segar dipetik dari kebun petani Desa Tani Makmur. Stok terbatas mengikuti hasil panen.', badge: 'Stok terbatas', trend: '+15,2%', gallery: [img.chili, img.farmer, img.field] }
    ];
    // Profil petani demo. Potret berasal dari foto stok Pexels dan bukan identitas
    // orang sebenarnya; lokasi/jadwal adalah contoh yang harus dikonfirmasi sebelum datang.
    const farmerDirectory = {
        'Bambang Susnino': {
            photo: img.profiles.bambang, role: 'Petani padi', experience: '12 tahun bertani',
            location: 'Jl. Bojongsoang', mapQuery: 'Jl. Bojongsoang, Bojongsoang, Kabupaten Bandung, Jawa Barat, Indonesia',
            days: 'Senin–Sabtu', dayIndexes: [1, 2, 3, 4, 5, 6], slots: ['08.00–10.00 WIB', '10.00–12.00 WIB', '13.00–15.00 WIB'],
            bio: 'Mengelola hasil panen padi dan gabah. Pembeli dapat memeriksa stok serta menjadwalkan pengambilan langsung.'
        },
        'Joto Wiroro': {
            photo: img.profiles.joto, role: 'Petani padi', experience: '9 tahun bertani',
            location: 'Jl. Gedebage', mapQuery: 'Gedebage, Kota Bandung, Jawa Barat, Indonesia',
            days: 'Senin–Sabtu', dayIndexes: [1, 2, 3, 4, 5, 6], slots: ['09.00–11.00 WIB', '13.00–15.00 WIB', '15.00–16.30 WIB'],
            bio: 'Menyediakan gabah kering panen dengan jadwal pengambilan yang dapat disepakati sebelum transaksi.'
        },
        'Siti Aminah': {
            photo: img.profiles.siti, role: 'Petani cabai', experience: '7 tahun bertani',
            location: 'Dusun Krajan', mapQuery: 'Dusun Krajan, Gondanglegi, Kabupaten Malang, Jawa Timur, Indonesia',
            days: 'Senin–Jumat', dayIndexes: [1, 2, 3, 4, 5], slots: ['08.00–10.00 WIB', '10.00–12.00 WIB', '13.00–14.30 WIB'],
            bio: 'Fokus pada cabai segar yang dipetik mengikuti permintaan dan ketersediaan panen.'
        },
        'Pak Suparno': {
            photo: img.profiles.suparno, role: 'Petani bawang', experience: '15 tahun bertani',
            location: 'Jl. Raya Gondanglegi', mapQuery: 'Jalan Raya Gondanglegi, Gondanglegi, Kabupaten Malang, Jawa Timur, Indonesia',
            days: 'Senin–Sabtu', dayIndexes: [1, 2, 3, 4, 5, 6], slots: ['08.30–11.00 WIB', '13.00–15.00 WIB'],
            bio: 'Menyediakan bawang merah lokal. Silakan pilih waktu pengambilan agar hasil panen dapat disiapkan.'
        },
        'Darto Wijaya': {
            photo: img.profiles.darto, role: 'Petani jagung', experience: '10 tahun bertani',
            location: 'Dusun Sumber', mapQuery: 'Dusun Sumber, Gondanglegi, Kabupaten Malang, Jawa Timur, Indonesia',
            days: 'Senin–Sabtu', dayIndexes: [1, 2, 3, 4, 5, 6], slots: ['08.00–10.00 WIB', '13.00–16.00 WIB'],
            bio: 'Mengelola jagung pipil untuk kebutuhan rumah tangga dan pembelian dalam jumlah besar.'
        }
    };
    const farmerOf = p => {
        const base = farmerDirectory[p?.seller];
        const saved = findDemoAccount(p?.seller, 'seller');
        if (base)
            return saved?.photo ? { ...base, photo: saved.photo } : base;
        return { photo: saved?.photo || img.profiles.bambang, role: 'Petani mitra', experience: 'Profil contoh', location: p?.location || 'Lokasi belum diisi', mapQuery: `${p?.location || 'Desa Tani Makmur'}, Indonesia`, days: 'Konfirmasi dengan petani', dayIndexes: [1, 2, 3, 4, 5, 6], slots: ['08.00–10.00 WIB', '13.00–15.00 WIB'], bio: 'Informasi petani demo.' };
    };
    const orderStatusLabels = { pending: 'Menunggu konfirmasi', accepted: 'Diterima petani', ready: 'Siap diambil', completed: 'Selesai', rejected: 'Ditolak' };
    const orderStatusLabel = status => orderStatusLabels[status] || orderStatusLabels.pending;
    function orderItemsForSeller(order, sellerName) {
        const sellerKey = String(sellerName || '').trim().toLowerCase();
        if (Array.isArray(order?.items) && order.items.some(item => item && typeof item === 'object')) {
            return order.items.filter(item => String(item.farmerOwner || item.owner || item.farmer || '').trim().toLowerCase() === sellerKey)
                .map(item => ({ ...item, _legacy: false }));
        }
        return (Array.isArray(order?.pickups) ? order.pickups : [])
            .filter(item => String(item.farmer || '').trim().toLowerCase() === sellerKey)
            .map(item => ({ ...item, product: item.product || 'Produk dari pesanan lama', _legacy: true, status: 'pending' }));
    }
    const isBuyer = () => getDemoUser()?.role === 'buyer';
    const localToday = () => new Date().toLocaleDateString('sv-SE');
    const money = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
    const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    const read = (key, fallback) => {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        }
        catch {
            return fallback;
        }
    };
    const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
    const products = () => {
        const stored = read('ltd-products', null);
        if (!Array.isArray(stored))
            return seedProducts;
        // Perbarui foto untuk komoditas bawaan walau browser pernah menyimpan versi demo lama.
        return stored.map(row => {
            const fresh = seedProducts.find(item => Number(item.id) === Number(row.id));
            return fresh ? { ...row, image: row.customImage ? row.image : fresh.image, gallery: row.customImage ? (row.gallery || [row.image]) : fresh.gallery } : row;
        });
    };
    const commodityCategories = ['Padi', 'Cabai', 'Bawang', 'Jagung', 'Sayuran', 'Buah-buahan', 'Umbi-umbian', 'Kacang-kacangan', 'Rempah-rempah', 'Perkebunan', 'Hasil kebun lainnya'];
    const availableCategories = () => {
        const saved = read('ltd-categories', null);
        const source = Array.isArray(saved) ? saved : commodityCategories;
        return [...new Set(source.map(item => String(item || '').trim()).filter(Boolean))];
    };
    const saveCategories = rows => write('ltd-categories', [...new Set(rows.map(item => String(item || '').trim()).filter(Boolean))]);
    const categoryOptions = (selected = '') => {
        const rows = availableCategories();
        if (selected && !rows.includes(selected))
            rows.unshift(selected);
        return rows.map(category => `<option value="${esc(category)}" ${category === selected ? 'selected' : ''}>${esc(category)}</option>`).join('');
    };
    function defaultProductImage(category = '') {
        const value = String(category).toLowerCase();
        if (value.includes('padi') || value.includes('beras') || value.includes('gabah'))
            return img.rice;
        if (value.includes('cabai') || value.includes('cabe'))
            return img.chili;
        if (value.includes('bawang'))
            return img.onion;
        if (value.includes('jagung'))
            return img.corn;
        if (value.includes('buah'))
            return img.field;
        if (value.includes('sayur'))
            return img.field;
        if (value.includes('umbi'))
            return img.onion;
        if (value.includes('kacang'))
            return img.grains;
        if (value.includes('rempah'))
            return img.chili;
        return img.field;
    }
    const isSeller = () => getDemoUser()?.role === 'seller';
    const saveProducts = rows => write('ltd-products', rows);
    const cart = () => {
        const rows = read('ltd-cart', []);
        if (!Array.isArray(rows))
            return [];
        const validIds = new Set(products().map(item => Number(item.id)));
        return rows.map(row => ({ id: Number(row.id), qty: Math.max(0, Math.floor(Number(row.qty) || 0)), pickupDate: String(row.pickupDate || ''), pickupTime: String(row.pickupTime || '') }))
            .filter(row => validIds.has(row.id) && row.qty > 0);
    };
    const saveCart = rows => {
        const validIds = new Set(products().map(item => Number(item.id)));
        const clean = (Array.isArray(rows) ? rows : []).map(row => ({ id: Number(row.id), qty: Math.max(0, Math.floor(Number(row.qty) || 0)), pickupDate: String(row.pickupDate || ''), pickupTime: String(row.pickupTime || '') })).filter(row => validIds.has(row.id) && row.qty > 0);
        write('ltd-cart', clean);
        updateHeader();
    };
    const getDemoUser = () => {
        try {
            return JSON.parse(sessionStorage.getItem('ltd-demo-user') || 'null');
        }
        catch {
            return null;
        }
    };
    const profile = () => read('ltd-profile', { name: 'Buyer Username', phone: '', location: 'Desa Tani Makmur, Gondanglegi', description: 'Pembeli hasil tani lokal.', interests: ['Padi', 'Cabai'], photo: '' });
    const demoAccounts = () => read('ltd-demo-accounts', []);
    const accountKey = (name, role) => `${String(role || '').toLowerCase()}::${String(name || '').trim().toLowerCase()}`;
    const findDemoAccount = (name, role) => demoAccounts().find(item => accountKey(item.name, item.role) === accountKey(name, role));
    function saveDemoAccount(account) {
        const rows = demoAccounts();
        const key = accountKey(account.name, account.role);
        const index = rows.findIndex(item => accountKey(item.name, item.role) === key);
        if (index >= 0)
            rows[index] = { ...rows[index], ...account };
        else
            rows.push(account);
        write('ltd-demo-accounts', rows);
        return account;
    }
    const farmerReviews = () => read('ltd-farmer-ratings', []);
    function farmerRatingStats(name) {
        const rows = farmerReviews().filter(row => String(row.farmer).toLowerCase() === String(name).toLowerCase());
        return { count: rows.length, average: rows.length ? rows.reduce((sum, row) => sum + Number(row.rating || 0), 0) / rows.length : 0, rows: rows.sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0)) };
    }
    function compressProfilePhoto(file) {
        return new Promise((resolve, reject) => {
            if (!file)
                return resolve('');
            if (!/^image\/(jpeg|png|webp)$/i.test(file.type)) {
                reject(new Error('Gunakan foto JPG, PNG, atau WebP.'));
                return;
            }
            if (file.size > 6 * 1024 * 1024) {
                reject(new Error('Ukuran foto maksimal 6 MB.'));
                return;
            }
            const objectUrl = URL.createObjectURL(file);
            const image = new Image();
            image.onload = () => {
                try {
                    const maxEdge = 640, scale = Math.min(1, maxEdge / Math.max(image.width, image.height));
                    const canvas = document.createElement('canvas');
                    canvas.width = Math.max(1, Math.round(image.width * scale));
                    canvas.height = Math.max(1, Math.round(image.height * scale));
                    const context = canvas.getContext('2d');
                    if (!context)
                        throw new Error('Browser tidak mendukung pemrosesan foto.');
                    context.drawImage(image, 0, 0, canvas.width, canvas.height);
                    let dataUrl = canvas.toDataURL('image/webp', .82);
                    if (!dataUrl.startsWith('data:image/webp'))
                        dataUrl = canvas.toDataURL('image/jpeg', .82);
                    if (dataUrl.length > 1000000)
                        throw new Error('Foto masih terlalu besar setelah dikompres. Pilih foto lain.');
                    URL.revokeObjectURL(objectUrl);
                    resolve(dataUrl);
                }
                catch (error) {
                    URL.revokeObjectURL(objectUrl);
                    reject(error);
                }
            };
            image.onerror = () => { URL.revokeObjectURL(objectUrl); reject(new Error('Foto tidak dapat dibaca.')); };
            image.src = objectUrl;
        });
    }
    function compressProductPhoto(file) {
        return new Promise((resolve, reject) => {
            if (!file)
                return resolve('');
            if (!/^image\/(jpeg|png|webp)$/i.test(file.type)) {
                reject(new Error('Gunakan foto JPG, PNG, atau WebP.'));
                return;
            }
            if (file.size > 6 * 1024 * 1024) {
                reject(new Error('Ukuran setiap foto maksimal 6 MB.'));
                return;
            }
            const objectUrl = URL.createObjectURL(file), image = new Image();
            image.onload = () => {
                try {
                    const render = (maxEdge, quality) => {
                        const scale = Math.min(1, maxEdge / Math.max(image.width, image.height));
                        const canvas = document.createElement('canvas');
                        canvas.width = Math.max(1, Math.round(image.width * scale));
                        canvas.height = Math.max(1, Math.round(image.height * scale));
                        const context = canvas.getContext('2d');
                        if (!context)
                            throw new Error('Browser tidak mendukung pemrosesan foto.');
                        context.drawImage(image, 0, 0, canvas.width, canvas.height);
                        let dataUrl = canvas.toDataURL('image/webp', quality);
                        if (!dataUrl.startsWith('data:image/webp'))
                            dataUrl = canvas.toDataURL('image/jpeg', quality);
                        return dataUrl;
                    };
                    let dataUrl = render(960, .78);
                    if (dataUrl.length > 700000)
                        dataUrl = render(760, .68);
                    if (dataUrl.length > 720000)
                        throw new Error('Foto masih terlalu besar setelah dikompres. Pilih foto yang lebih kecil.');
                    URL.revokeObjectURL(objectUrl);
                    resolve(dataUrl);
                }
                catch (error) {
                    URL.revokeObjectURL(objectUrl);
                    reject(error);
                }
            };
            image.onerror = () => { URL.revokeObjectURL(objectUrl); reject(new Error('Foto tidak dapat dibaca.')); };
            image.src = objectUrl;
        });
    }
    function accountPhoto(user = getDemoUser()) {
        if (!user)
            return '';
        const saved = findDemoAccount(user.name, user.role);
        return user.photo || saved?.photo || (user.role === 'buyer' ? profile().photo : '') || '';
    }
    function saveCurrentUser(user) {
        const photo = user.photo || accountPhoto(user);
        const next = { ...user, photo };
        sessionStorage.setItem('ltd-demo-user', JSON.stringify(next));
        saveDemoAccount({ name: next.name, role: next.role, photo });
        return next;
    }
    const showToast = (message, type = 'info', variant = '') => {
        let t = document.querySelector('.toast');
        if (!t) {
            t = document.createElement('div');
            t.className = 'toast';
            t.setAttribute('role', 'status');
            t.setAttribute('aria-live', 'polite');
            t.innerHTML = '<span class="toast-icon" aria-hidden="true"></span><span class="toast-message"></span><span class="toast-progress" aria-hidden="true"></span>';
            document.body.appendChild(t);
        }
        const icon = t.querySelector('.toast-icon');
        const text = t.querySelector('.toast-message');
        if (text)
            text.textContent = String(message || '');
        if (icon) {
            if (variant === 'review')
                icon.textContent = '⭐';
            else if (variant === 'profile')
                icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/><path d="M12 2.5l2.1 1.2 2.4-.1 1.2 2.1 2.1 1.2-.1 2.4 1.2 2.1-1.2 2.1.1 2.4-2.1 1.2-1.2 2.1-2.4-.1-2.1 1.2-2.1-1.2-2.4.1-1.2-2.1-2.1-1.2.1-2.4-1.2-2.1 1.2-2.1-.1-2.4 2.1-1.2 1.2-2.1 2.4.1z" opacity=".28"/></svg>';
            else if (variant === 'product')
                icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m4 8 8-4 8 4-8 4-8-4Z"/><path d="M4 8v9l8 4 8-4V8M12 12v9"/><path d="m9 6 8 4" opacity=".45"/></svg>';
            else if (variant === 'cart')
                icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 2-1.6L22 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="m10 9 2 2 4-4" stroke-width="1.8"/></svg>';
            else
                icon.innerHTML = type === 'success' ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 7v5m0 4h.01"/><circle cx="12" cy="12" r="9"/></svg>';
        }
        t.classList.remove('toast-success', 'toast-info', 'toast-review', 'toast-profile', 'toast-product', 'toast-cart', 'show');
        void t.offsetWidth;
        t.classList.add(type === 'success' ? 'toast-success' : 'toast-info', 'show');
        if (variant === 'review')
            t.classList.add('toast-review');
        if (variant === 'profile')
            t.classList.add('toast-profile');
        if (variant === 'product')
            t.classList.add('toast-product');
        if (variant === 'cart')
            t.classList.add('toast-cart');
        clearTimeout(window.__toastTimer);
        window.__toastTimer = setTimeout(() => t.classList.remove('show'), 3600);
    };
    const queueToast = (message, type = 'success', variant = '') => {
        try {
            sessionStorage.setItem('ltd-flash-toast', JSON.stringify({ message, type, variant }));
        }
        catch { /* Browser storage may be unavailable. */ }
    };
    const consumeQueuedToast = () => {
        try {
            const raw = sessionStorage.getItem('ltd-flash-toast');
            if (!raw)
                return;
            sessionStorage.removeItem('ltd-flash-toast');
            const item = JSON.parse(raw);
            window.setTimeout(() => showToast(item.message || 'Berhasil disimpan.', item.type || 'success', item.variant || ''), 180);
        }
        catch { /* Ignore malformed one-time messages. */ }
    };
    const getParam = key => new URLSearchParams(location.search).get(key);
    const pageRoot = document.querySelector('[data-page-content]');
    const currentPage = document.body.dataset.page || '';
    function updateHeader() {
        const user = getDemoUser();
        const label = document.querySelector('[data-account-label]');
        const initial = document.querySelector('[data-profile-initial]');
        if (label)
            label.textContent = user ? (user.role === 'seller' ? 'Penjual' : user.name || 'Akun saya') : 'Masuk';
        if (initial) {
            const photo = accountPhoto(user);
            if (photo)
                initial.innerHTML = `<img src="${esc(photo)}" alt="Foto profil">`;
            else
                initial.textContent = user ? (user.name || 'U').slice(0, 1).toUpperCase() : '↗';
        }
        const cartLink = document.querySelector('[data-cart-link]');
        if (cartLink && user?.role === 'seller') {
            cartLink.href = currentPage.startsWith('seller') ? 'products.html' : 'seller/products.html';
            cartLink.title = 'Kelola produk';
            cartLink.setAttribute('aria-label', 'Kelola produk');
            cartLink.classList.add('manage-products-link');
            cartLink.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5z"/><path d="M4 7.5 12 12l8-4.5M12 12v9M8 5.2l8 4.5"/></svg><span class="manage-products-label">Kelola produk</span>';
        }
        else if (cartLink) {
            cartLink.href = currentPage.startsWith('seller') ? '../cart.html' : 'cart.html';
            cartLink.title = 'Keranjang';
            cartLink.setAttribute('aria-label', 'Keranjang');
            cartLink.classList.remove('manage-products-link');
            // Keep the HTML static and insert the quantity as text. This avoids showing
            // an uninterpreted template expression inside the navigation badge.
            cartLink.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 2-1.6L22 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg><span class="cart-count" data-cart-count></span>';
            const cartCount = isBuyer() ? cart().reduce((sum, item) => sum + Math.max(0, Number(item.qty) || 0), 0) : 0;
            const cartBadge = cartLink.querySelector('[data-cart-count]');
            if (cartBadge)
                cartBadge.textContent = String(cartCount);
        }
        document.querySelectorAll('[data-add]').forEach(button => button.textContent = isSeller() ? '✎ Kelola produk' : isBuyer() ? '＋ Keranjang' : '🔒 Login untuk beli');
        const detailAdd = document.getElementById('detailAdd');
        if (detailAdd)
            detailAdd.textContent = isBuyer() ? '＋ Tambah ke keranjang' : '🔒 Login untuk tambah ke keranjang';
    }
    function addToCart(id, qty = 1, pickupDate = '', pickupTime = '') {
        const p = products().find(item => Number(item.id) === Number(id));
        if (!p) {
            showToast('Produk tidak ditemukan atau sudah tidak tersedia.');
            return false;
        }
        const amount = Math.max(1, Math.floor(Number(qty) || 1));
        const stock = Math.max(0, Math.floor(Number(p.stock) || 0));
        if (stock < 1) {
            showToast('Stok produk sedang kosong.');
            return false;
        }
        if (!isBuyer()) {
            openLoginModal({ forceBuyer: true, reason: 'Masuk sebagai pembeli untuk menambahkan hasil panen ke keranjang.', pendingAction: { id: Number(id), qty: amount, pickupDate, pickupTime } });
            return false;
        }
        const list = cart();
        const found = list.find(item => Number(item.id) === Number(id));
        if (found) {
            found.qty = Math.min(stock, found.qty + amount);
            if (pickupDate)
                found.pickupDate = pickupDate;
            if (pickupTime)
                found.pickupTime = pickupTime;
        }
        else
            list.push({ id: Number(id), qty: Math.min(stock, amount), pickupDate, pickupTime });
        saveCart(list);
        showToast('Berhasil ditambahkan ke keranjang!', 'success', 'cart');
        return true;
    }
    function productById(id) { return products().find(p => Number(p.id) === Number(id)) || products()[0]; }
    function avatarMarkup(p, cls = 'avatar') { const f = farmerOf(p); return `<img class="${cls} farmer-avatar-photo" src="${f.photo}" alt="Foto stok profil petani ${esc(p.seller)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">`; }
    function productRow(p) {
        const f = farmerOf(p), stats = farmerRatingStats(p.seller), rating = stats.count ? (stats.average.toFixed(1) + ' ★') : (`${p.rating || '—'} ★ demo`);
        const action = isSeller() ? `<button type="button" data-seller-edit="${p.id}">✎ Kelola produk</button>` : `<button type="button" data-add="${p.id}">${isBuyer() ? '＋ Keranjang' : '🔒 Login untuk beli'}</button>`;
        return `<article class="product-row has-float" tabindex="0" aria-label="Informasi ${esc(p.name)} dari ${esc(p.seller)}" data-open-product="${p.id}">
  ${avatarMarkup(p)}
  <div class="row-info">
    <span class="tag">${esc(p.category)}</span>
    <h3>
      ${esc(p.seller)}
    </h3>
    <p>
      ⌖ ${esc(f.location)} · ${esc(p.name)}
    </p>
    <div class="row-actions">
      <button type="button" data-detail="${p.id}">Lihat hasil panen</button>${action}
    </div>
  </div>
  <div class="row-price">
    <strong>${money(p.price)}</strong><span>/ kg · Stok ${Number(p.stock).toLocaleString('id-ID')} kg</span>
  </div>
  <div class="float-window" role="tooltip">
    <span class="float-label">PROFIL PETANI & HASIL PANEN</span><strong>${esc(p.name)}</strong>
    <p>
      Dikelola ${esc(p.seller)} · ${esc(f.role)}. Lokasi: ${esc(f.location)}. Jadwal pengambilan ${esc(f.days.toLowerCase())}.
    </p>
    <div class="float-meta">
      <span>★ ${esc(rating)}</span><span>${money(p.price)} / kg</span><span>Stok ${Number(p.stock).toLocaleString('id-ID')} kg</span>
    </div>
  </div>
</article>`;
    }
    function home() {
        const list = products();
        return `<section class="hero">
  <div class="container">
    <div class="hero-panel">
      <div class="hero-copy">
        <span class="eyebrow"><i class="pulse-dot"></i> Pasar hasil tani lokal</span>
        <h1>
          Temukan sumber bahan baku <em>terbaik</em> untuk bisnismu.
        </h1>
        <p>
          Lumbung Tani Digital mempertemukan petani Desa Tani Makmur dengan pembeli secara langsung. Temukan hasil panen, bandingkan harga, dan pesan dengan lebih mudah.
        </p>
        <div class="hero-buttons">
          <a class="btn btn-primary" href="catalog.html">Mulai menjelajah ↗</a><a class="btn btn-light" href="login.html">Gabung sebagai petani</a>
        </div>
      </div>
      <div class="hero-visual">
        <div class="hero-photo-wrap">
          <img class="hero-photo" src="${img.field}" alt="Hamparan sawah padi siap panen di Bandung" fetchpriority="high" decoding="async">
          <div class="floating-price">
            <small>Contoh harga gabah</small><strong>Rp 8.000/kg</strong><span>● Harga demo</span>
          </div>
          <div class="floating-stamp">
            PANEN<br>LOKAL<br>✳
          </div>
        </div>
      </div>
    </div>
    <div class="metric-grid">
      <div class="metric-card has-float" tabindex="0">
        <div class="metric-icon">
          🌾
        </div>
        <div>
          <small>Wilayah kemitraan</small><strong>Indonesia</strong>
        </div>
        <div class="float-window" role="tooltip">
          <span class="float-label">CAKUPAN LAYANAN</span><strong>Jangkauan komunitas</strong>
          <p>
            Prototype ini berfokus pada petani dan pembeli di Desa Tani Makmur, Kecamatan Gondanglegi, Kabupaten Malang.
          </p>
          <div class="float-meta">
            <span>Pasar lokal</span><span>Jaringan petani</span>
          </div>
        </div>
      </div>
      <div class="metric-card has-float" tabindex="0">
        <div class="metric-icon">
          🤝
        </div>
        <div>
          <small>Supplier terdaftar</small><strong>50+</strong>
        </div>
        <div class="float-window" role="tooltip">
          <span class="float-label">MITRA PETANI</span><strong>Petani & pemasok</strong>
          <p>
            Angka ini merupakan ilustrasi pada prototype. Pada implementasi penuh, jumlah mitra akan dihitung dari akun penjual yang terverifikasi.
          </p>
          <div class="float-meta">
            <span>Data simulasi</span><span>Verifikasi penjual</span>
          </div>
        </div>
      </div>
      <div class="metric-card has-float" tabindex="0">
        <div class="metric-icon">
          📈
        </div>
        <div>
          <small>Informasi harga</small><strong>Real time*</strong>
        </div>
        <div class="float-window" role="tooltip">
          <span class="float-label">TRANSPARANSI HARGA</span><strong>Pantau harga komoditas</strong>
          <p>
            Harga yang terlihat saat ini adalah data demo, belum diperbarui otomatis dari pasar. Integrasi sumber harga diperlukan untuk fitur real-time.
          </p>
          <div class="float-meta">
            <span>Harga contoh</span><span>Per kilogram</span>
          </div>
        </div>
      </div>
      <div class="metric-card has-float" tabindex="0">
        <div class="metric-icon">
          ⭐
        </div>
        <div>
          <small>Kepercayaan</small><strong>Terpercaya</strong>
        </div>
        <div class="float-window" role="tooltip">
          <span class="float-label">ULASAN KOMUNITAS</span><strong>Penilaian pembeli</strong>
          <p>
            Rating membantu pembeli membandingkan produk dan pengalaman transaksi. Nilai pada prototype masih berupa data simulasi.
          </p>
          <div class="float-meta">
            <span>Rating produk</span><span>Ulasan pembeli</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="section-head">
      <div>
        <div class="section-kicker">
          Most searched commodity
        </div>
        <h2 class="section-title">
          Komoditas paling dicari
        </h2>
        <p class="section-desc">
          Lihat hasil panen yang sering dicari pembeli di sekitar Desa Tani Makmur.
        </p>
      </div>
      <a class="text-link" href="catalog.html">Lihat semua komoditas →</a>
    </div>
    <div class="commodity-grid">
      ${[{ name: 'Cabai Merah', cat: 'Cabai', photo: img.chili, id: 3, price: 32000 }, { name: 'Padi / Gabah', cat: 'Padi', photo: img.rice, id: 1, price: 8000 }, { name: 'Bawang Merah', cat: 'Bawang', photo: img.onion, id: 4, price: 28000 }].map(x => `<a class="commodity-card has-float" href="product.html?id=${x.id}"><img src="${x.photo}" alt="${x.name}" loading="lazy" decoding="async">
  <div class="commodity-copy">
    <small>${x.cat}</small>
    <h3>
      ${x.name}
    </h3>
    <div class="bottom-line">
      <strong>${money(x.price)}<span>/kg</span></strong><span>Jelajahi ↗</span>
    </div>
  </div>
  <div class="float-window" role="tooltip">
    <span class="float-label">PILIHAN KOMODITAS</span><strong>${x.name}</strong>
    <p>
      Foto menampilkan ${x.name.toLowerCase()} sesuai kategori. Buka detail untuk melihat informasi petani, harga per kilogram, stok, dan foto panen.
    </p>
    <div class="float-meta">
      <span>${x.cat}</span><span>${money(x.price)} / kg</span>
    </div>
  </div>
</a>`).join('')}
    </div>
  </div>
</section>
<section class="section soft" id="how">
  <div class="container">
    <div class="section-head">
      <div>
        <div class="section-kicker">
          Cara kerja
        </div>
        <h2 class="section-title">
          Lebih dekat dari kebun ke pembeli.
        </h2>
      </div>
    </div>
    <div class="how-grid">
      <div class="how-card">
        <div class="num">
          01
        </div>
        <div class="ico">
          🔎
        </div>
        <h3>
          Temukan komoditas
        </h3>
        <p>
          Cari padi, cabai, bawang, dan jagung berdasarkan harga serta lokasi petani.
        </p>
      </div>
      <div class="how-card">
        <div class="num">
          02
        </div>
        <div class="ico">
          🧺
        </div>
        <h3>
          Pesan hasil panen
        </h3>
        <p>
          Pilih jumlah produk dan kirim permintaan pengambilan kepada petani.
        </p>
      </div>
      <div class="how-card">
        <div class="num">
          03
        </div>
        <div class="ico">
          🤝
        </div>
        <h3>
          Konfirmasi langsung
        </h3>
        <p>
          Petani dan pembeli dapat menyepakati jumlah serta jadwal pengambilan.
        </p>
      </div>
    </div>
  </div>
</section>
<div class="container">
  <section class="cta">
    <div>
      <h2>
        Hasil panen lokal, peluang lebih luas.
      </h2>
      <p>
        Mulai terhubung dengan petani dan pembeli Desa Tani Makmur.
      </p>
    </div>
    <a class="btn btn-dark" href="catalog.html">Jelajahi pasar ↗</a>
  </section>
</div>`;
    }
    function catalog() {
        const q = (getParam('q') || '').trim().toLowerCase();
        const cat = getParam('category') || 'Semua';
        const sort = getParam('sort') || 'recommended';
        let list = products().filter(p => (cat === 'Semua' || p.category === cat) && (!q || [p.name, p.category, p.seller, p.location].join(' ').toLowerCase().includes(q)));
        if (sort === 'low')
            list.sort((a, b) => a.price - b.price);
        if (sort === 'high')
            list.sort((a, b) => b.price - a.price);
        if (sort === 'rating')
            list.sort((a, b) => (farmerRatingStats(b.seller).count ? farmerRatingStats(b.seller).average : b.rating) - (farmerRatingStats(a.seller).count ? farmerRatingStats(a.seller).average : a.rating));
        if (sort === 'near')
            list.sort((a, b) => a.location.localeCompare(b.location));
        return `<section class="page">
  <div class="container">
    <div class="page-heading">
      <div>
        <div class="breadcrumb">
          <a href="index.html">Beranda</a> / Komoditas
        </div>
        <h1>
          ${cat === 'Semua' ? 'Temukan hasil panen' : `Komoditas ${esc(cat)}`}
        </h1>
        <p>
          Pilih hasil panen langsung dari petani Desa Tani Makmur.
        </p>
      </div>
      <span class="tag">Harga & stok data demo</span>
    </div>
    <div class="catalog-toolbar">
      <div class="catalog-count">
        Menampilkan <strong>${list.length}</strong> hasil ${q ? `untuk “${esc(q)}”` : ''}
      </div>
      <div class="sort-wrap">
        <button class="btn btn-primary btn-small" id="sortToggle">⚑ Urutkan</button>
        <div class="sort-pop" id="sortPop">
          <button data-sort="low" class="${sort === 'low' ? 'active' : ''}">Termurah</button><button data-sort="high" class="${sort === 'high' ? 'active' : ''}">Termahal</button><button data-sort="near" class="${sort === 'near' ? 'active' : ''}">Lokasi (A–Z)</button><button data-sort="rating" class="${sort === 'rating' ? 'active' : ''}">Rating tertinggi</button>
        </div>
      </div>
    </div>
    <div class="catalog-toolbar catalog-filter-toolbar">
      <div class="catalog-filter-list">
        ${['Semua', ...availableCategories()].map(c => `<a class="btn btn-small catalog-filter-link ${cat === c ? 'btn-dark' : 'btn-light'}" data-catalog-category="${esc(c)}" aria-current="${cat === c ? 'true' : 'false'}" href="catalog.html?category=${encodeURIComponent(c)}">${esc(c)}</a>`).join('')}
      </div>
      <a class="text-link" data-catalog-reset href="catalog.html">Reset filter</a>
    </div>
    <div class="product-list" data-catalog-results>
      ${list.length ? list.map(productRow).join('') : `<div class="empty-state"><div style="font-size:30px">🌱</div><strong>Komoditas belum ditemukan</strong><span>Coba kata kunci atau kategori lain.</span></div>`}
    </div>
  </div>
</section>`;
    }
    function farmerRatingPanel(p, stats, currentUser, myReview) {
        const initialRating = Number(myReview?.rating || 5);
        const newReviewId = sessionStorage.getItem('ltd-new-review-id');
        const reviewsMarkup = stats.rows.slice(0, 4).map(row => {
            const buyer = row.buyer || 'Pembeli', isNew = Boolean(newReviewId && String(row.createdAt) === newReviewId);
            const initial = String(buyer).trim().charAt(0).toUpperCase() || 'P';
            return `<article class="farmer-review ${isNew ? 'is-new-review' : ''}">
  <div class="review-avatar" aria-hidden="true">
    ${esc(initial)}
  </div>
  <div class="review-main">
    <div class="review-top">
      <div class="review-person">
        <strong>${esc(buyer)}</strong><small>${esc(row.date || '')}</small>
      </div>
      <span class="review-rating"><span aria-hidden="true">★</span> ${Number(row.rating).toFixed(0)}/5 ${isNew ? '<em>Baru</em>' : ''}</span>
    </div>
    <p>
      ${esc(row.comment || 'Pembeli memberikan penilaian tanpa ulasan tertulis.')}
    </p>
  </div>
</article>`;
        }).join('');
        if (newReviewId)
            sessionStorage.removeItem('ltd-new-review-id');
        return `<section class="farmer-rating-card" aria-labelledby="farmerRatingTitle">
  <div class="farmer-rating-heading">
    <div>
      <span class="section-kicker">PENILAIAN PEMBELI</span>
      <h2 id="farmerRatingTitle">
        Bagaimana pengalamanmu dengan petani ini?
      </h2>
      <p>
        Rating membantu pembeli lain mengenal kualitas layanan petani.
      </p>
    </div>
    <div class="farmer-rating-score">
      <strong>${stats.count ? stats.average.toFixed(1) : '—'}</strong><span aria-label="Rating bintang">★★★★★</span><small>${stats.count} penilaian</small>
    </div>
  </div>
  <div class="farmer-rating-content">
    <form id="farmerRatingForm" data-farmer-name="${esc(p.seller)}">
      <p class="rating-form-title">
        ${myReview ? 'Perbarui penilaian kamu' : 'Berikan rating untuk ' + esc(p.seller)}
      </p>
      <input type="hidden" name="rating" value="${initialRating}" id="farmerRatingValue">
      <div class="rating-star-picker" role="group" aria-label="Pilih rating dari satu sampai lima">
        ${[1, 2, 3, 4, 5].map(value => `<button type="button" class="rating-star ${value <= initialRating ? 'active' : ''}" data-rating-star="${value}" aria-label="${value} dari 5 bintang" aria-pressed="${value === initialRating}">★</button>`).join('')}
      </div>
      <label class="rating-comment-label" for="farmerRatingComment">Ulasan (opsional)</label><textarea id="farmerRatingComment" name="comment" maxlength="300" placeholder="Ceritakan pengalamanmu saat berbelanja...">${esc(myReview?.comment || '')}</textarea><button class="btn btn-green" type="submit">${myReview ? 'Perbarui rating' : 'Kirim rating'} ↗</button><small class="rating-demo-note">Rating disimpan di browser ini dalam mode prototype. Sistem produksi perlu menyimpan ulasan melalui backend.</small>
    </form>
    <div class="farmer-reviews-list">
      <div class="reviews-list-heading">
        <h3>
          Ulasan terbaru
        </h3>
        <span>${stats.count} ulasan</span>
      </div>
      <div class="reviews-feed">
        ${reviewsMarkup || '<div class="no-farmer-reviews"><span aria-hidden="true">✦</span><strong>Belum ada ulasan</strong><p>Jadilah pembeli pertama yang berbagi pengalaman dengan petani ini.</p></div>'}
      </div>
    </div>
  </div>
</section>`;
    }
    function detail() {
        const p = productById(getParam('id') || 1), f = farmerOf(p);
        const farmerStats = farmerRatingStats(p.seller), currentUser = getDemoUser();
        const myFarmerReview = farmerStats.rows.find(row => String(row.buyer).toLowerCase() === String(currentUser?.name || '').toLowerCase()) || null;
        const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(f.mapQuery)}`;
        const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(f.mapQuery)}&output=embed`;
        const existing = cart().find(x => Number(x.id) === Number(p.id));
        const sellerView = isSeller();
        const slots = f.slots.map(x => `<option value="${esc(x)}" ${existing?.pickupTime === x ? 'selected' : ''}>${esc(x)}</option>`).join('');
        return `<section class="page">
  <div class="container">
    <div class="page-heading">
      <div>
        <div class="breadcrumb">
          <a href="index.html">Beranda</a> / <a href="catalog.html?category=${encodeURIComponent(p.category)}">${esc(p.category)}</a> / Detail produk
        </div>
        <h1>
          Detail hasil panen
        </h1>
      </div>
      <a class="btn btn-light btn-small" href="catalog.html?category=${encodeURIComponent(p.category)}">← Kembali</a>
    </div>
    <div class="detail-layout">
      <div class="detail-gallery-wrap">
        <img class="detail-main" data-detail-main src="${esc(p.image)}" alt="${esc(p.name)}" decoding="async">
        <div class="gallery" role="group" aria-label="Galeri foto ${esc(p.name)}">
          ${[p.image, ...(p.gallery || []).filter(photo => photo && photo !== p.image)].slice(0, 5).map((photo, i) => `<button class="gallery-thumb ${i === 0 ? 'active' : ''}" type="button" data-gallery-image="${esc(photo)}" aria-pressed="${i === 0 ? 'true' : 'false'}" aria-label="Tampilkan foto ${i + 1} dari ${esc(p.name)}"><img src="${esc(photo)}" alt="Foto ${esc(p.name)} ${i + 1}" loading="lazy" decoding="async"></button>`).join('')}
        </div>
      </div>
      <div class="detail-info">
        <span class="tag">🌾 ${esc(p.category)} · ${esc(p.badge)}</span>
        <h1>
          ${esc(p.name)}
        </h1>
        <div class="detail-rating">
          ★ ${farmerStats.count ? farmerStats.average.toFixed(1) : p.rating} / 5 <span>(${farmerStats.count ? farmerStats.count + ' penilaian pembeli' : 'rating contoh produk'})</span>
        </div>
        <div class="detail-price">
          ${money(p.price)} <small>/ ${esc(p.unit)}</small>
        </div>
        <p class="detail-desc">
          ${esc(p.description)}
        </p>
        <div class="detail-facts">
          <div class="fact">
            <small>Harga saat ini</small><strong>${money(p.price)}/${p.unit}</strong>
          </div>
          <div class="fact">
            <small>Panen terakhir</small><strong>${esc(p.harvest)}</strong>
          </div>
          <div class="fact">
            <small>Perubahan harga</small><strong>${esc(p.trend || 'Data demo')}</strong>
          </div>
          <div class="fact">
            <small>Stok tersedia</small><strong>${Number(p.stock).toLocaleString('id-ID')} kg</strong>
          </div>
        </div>
        <div class="farmer-mini">
          <img src="${f.photo}" alt="Foto stok profil petani ${esc(p.seller)}" loading="lazy" referrerpolicy="no-referrer">
          <div>
            <strong>${esc(p.seller)}</strong><small>${esc(f.role)} · ${esc(f.experience)}</small>
          </div>
          <span class="verified-pill">✓ Mitra</span>
        </div>
        
      ${sellerView ? `<div class="seller-product-notice">
  <strong>Mode akun petani/penjual</strong><span>Kamu sedang melihat katalog sebagai penjual. Kelola harga, stok, kategori, dan foto komoditas dari halaman produk.</span><a class="btn btn-green" href="seller/products.html?edit=${p.id}">✎ Edit produk ini</a>
</div>` : `<div class="qty-row">
  <strong>Jumlah (kg)</strong>
  <div class="qty">
    <button id="qtyMinus" type="button">−</button><span id="detailQty">1</span><button id="qtyPlus" type="button">+</button>
  </div>
  <small>Maks. ${Number(p.stock).toLocaleString('id-ID')} kg</small>
</div>
<div class="pickup-inline">
  <label for="detailPickupDate">Tanggal pengambilan</label><input type="date" id="detailPickupDate" min="${localToday()}" value="${esc(existing?.pickupDate || '')}"><label for="detailPickupTime">Pilih jam</label><select id="detailPickupTime"><option value="">Pilih jadwal</option>${slots}</select><small>Hari tersedia: ${esc(f.days)}. Jadwal contoh, perlu konfirmasi petani.</small>
</div>
<div class="detail-actions">
  <button class="btn btn-primary" id="detailAdd">${isBuyer() ? '＋ Tambah ke keranjang' : '🔒 Login untuk tambah ke keranjang'}</button><button class="btn btn-light" id="detailBuy">Pesan sekarang ↗</button>
</div>
<p class="security-note">
  Pembelian hanya tersedia untuk akun pembeli yang sudah masuk. Harga dan rating merupakan data contoh prototype.
</p>`}
      </div>
    </div>
    <section class="farmer-details">
      <div class="farmer-profile-card">
        <div class="farmer-profile-top">
          <img src="${f.photo}" alt="Foto stok profil ${esc(p.seller)}" loading="lazy" referrerpolicy="no-referrer">
          <div>
            <span class="section-kicker">PETANI MITRA</span>
            <h2>
              ${esc(p.seller)}
            </h2>
            <p>
              ${esc(f.role)} · ${esc(f.experience)}
            </p>
          </div>
          <span class="farmer-badge">Profil petani</span>
        </div>
        <p class="farmer-bio">
          ${esc(f.bio)}
        </p>
        <div class="farmer-quick-facts">
          <div>
            <small>Lokasi tercatat</small><strong>${esc(f.location)}</strong>
          </div>
          <div>
            <small>Hari pengambilan</small><strong>${esc(f.days)}</strong>
          </div>
          <div>
            <small>Jam tersedia</small><strong>${esc(f.slots.join(' · '))}</strong>
          </div>
        </div>
      </div>
      <div class="location-card">
        <div class="location-card-head">
          <div>
            <span class="section-kicker">LOKASI PENGAMBILAN</span>
            <h2>
              Temukan lokasi petani
            </h2>
            <p>
              Area pencarian: ${esc(f.mapQuery)}
            </p>
          </div>
          <a class="btn btn-green btn-small" href="${mapUrl}" target="_blank" rel="noopener noreferrer">Buka Google Maps ↗</a>
        </div>
        <div class="map-frame">
          <iframe src="${embedUrl}" title="Peta pencarian lokasi ${esc(p.seller)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
        </div>
        <p class="map-disclaimer">
          Peta ini menampilkan hasil pencarian alamat, bukan titik GPS yang telah diverifikasi. Hubungi petani untuk memastikan titik temu sebelum berangkat.
        </p>
      </div>
    </section>
    ${farmerRatingPanel(p, farmerStats, currentUser, myFarmerReview)}

  </div>
</section>`;
    }
    function profilePage() {
        const u = getDemoUser() || { name: 'Buyer Username' };
        const p = profile();
        const selected = p.interests || [];
        const photo = p.photo || u.photo || '';
        return `<section class="page">
  <div class="container">
    <div class="page-heading">
      <div>
        <div class="breadcrumb">
          <a href="index.html">Beranda</a> / Akun
        </div>
        <h1>
          Profil pembeli
        </h1>
        <p>
          Kelola informasi, foto profil, dan minat komoditas yang kamu cari.
        </p>
      </div>
      <a class="btn btn-light btn-small" href="index.html">← Beranda</a>
    </div>
    <div class="profile-layout">
      <aside class="panel profile-side">
        <div class="big-avatar">
          ${photo ? `<img src="${esc(photo)}" alt="Foto profil ${esc(p.name || u.name)}">` : '♙'}
        </div>
        <h3>
          ${esc(p.name || u.name)}
        </h3>
        <p>
          Pembeli Lumbung Tani Digital
        </p>
        <div class="profile-menu">
          <a class="active" href="profile.html">♙ Profil saya</a><a href="orders.html">▤ Riwayat pesanan</a><a href="cart.html">🛒 Keranjang belanja</a><a href="#" data-logout>↪ Keluar akun</a>
        </div>
      </aside>
      <div class="panel profile-form-panel">
        <div class="panel-heading-copy">
          <span class="section-kicker">PENGATURAN AKUN</span>
          <h2>
            Informasi akun
          </h2>
          <p>
            Pastikan informasi kontak dan foto profilmu tetap terbaru.
          </p>
        </div>
        <form id="profileForm">
          <div class="form-grid">
            <div class="field full profile-photo-editor profile-photo-editor-buyer">
              <div class="profile-photo-preview">
                ${photo ? `<img src="${esc(photo)}" alt="Pratinjau foto profil" data-photo-preview>` : '<span data-photo-placeholder>♙</span>'}
              </div>
              <div class="profile-photo-copy">
                <span class="profile-photo-kicker">IDENTITAS AKUN</span><strong>Foto profil</strong>
                <p>
                  Gunakan foto yang jelas agar akunmu lebih mudah dikenali.
                </p>
                <div class="profile-photo-actions">
                  <label class="file-pick-button" for="profilePhotoInput">Pilih foto</label><input class="visually-hidden-file" id="profilePhotoInput" type="file" name="profilePhoto" accept="image/jpeg,image/png,image/webp" data-photo-input><small>JPG, PNG, atau WebP · maksimal 6 MB</small>
                </div>
              </div>
            </div>
            <div class="field">
              <label for="buyerProfileName">Nama pengguna</label><input id="buyerProfileName" name="name" value="${esc(p.name || u.name)}" required maxlength="60" placeholder="Nama yang akan dilihat petani">
            </div>
            <div class="field">
              <label for="buyerProfilePhone">Nomor telepon</label><input id="buyerProfilePhone" name="phone" type="tel" value="${esc(p.phone || '')}" placeholder="08xxxxxxxxxx" autocomplete="tel">
            </div>
            <div class="field full">
              <label for="buyerProfileLocation">Lokasi</label><input id="buyerProfileLocation" name="location" value="${esc(p.location || '')}" placeholder="Alamat atau desa">
            </div>
            <div class="field full">
              <label for="buyerProfileDescription">Deskripsi singkat</label><textarea id="buyerProfileDescription" name="description" placeholder="Ceritakan kebutuhan belanjamu...">${esc(p.description || '')}</textarea>
            </div>
            <div class="field full">
              <label>Minat produk</label>
              <p class="field-hint">
                Pilih komoditas yang paling sering kamu cari.
              </p>
              <div class="interest-pills">
                ${availableCategories().map(x => `<label><input type="checkbox" name="interests" value="${esc(x)}" ${selected.includes(x) ? 'checked' : ''}> ${esc(x)}</label>`).join('')}
              </div>
            </div>
          </div>
          <div class="profile-form-actions">
            <button class="btn btn-green" type="submit">Simpan perubahan</button><span>Informasi ini digunakan untuk membantu petani mengenali pesananmu.</span>
          </div>
        </form>
        <p class="security-note">
          Mode prototype: profil dan foto disimpan di browser ini. Untuk penggunaan nyata, simpan profil melalui API dengan otorisasi pengguna.
        </p>
      </div>
    </div>
  </div>
</section>`;
    }
    function cartPage() {
        if (!isBuyer())
            return `<section class="page">
  <div class="container">
    <div class="locked-cart">
      <div class="locked-icon">
        🔐
      </div>
      <span class="section-kicker">AKSES PEMBELI</span>
      <h1>
        Masuk untuk membuka keranjang
      </h1>
      <p>
        Keranjang, pemesanan, dan konfirmasi pengambilan hanya tersedia untuk akun pembeli yang sudah login.
      </p>
      <button class="btn btn-primary" id="cartLogin" type="button">Masuk sebagai pembeli ↗</button><a class="text-link" href="catalog.html">Lanjut menjelajah katalog</a>
    </div>
  </div>
</section>`;
        const rows = cart().map(x => ({ qty: x.qty, p: products().find(p => Number(p.id) === Number(x.id)), pickupDate: x.pickupDate || '', pickupTime: x.pickupTime || '' })).filter(x => x.p);
        const total = rows.reduce((sum, x) => sum + x.qty * x.p.price, 0);
        const totalQty = rows.reduce((sum, x) => sum + x.qty, 0);
        return `<section class="page">
  <div class="container">
    <div class="page-heading">
      <div>
        <div class="breadcrumb">
          <a href="index.html">Beranda</a> / Keranjang
        </div>
        <h1>
          Keranjang belanja
        </h1>
        <p>
          Periksa jumlah produk dan atur jadwal pengambilan sebelum konfirmasi.
        </p>
      </div>
      <a href="catalog.html" class="btn btn-light btn-small">＋ Tambah produk</a>
    </div>
    ${rows.length ? `<div class="cart-layout">
  <div class="panel cart-products-panel">
    <h2>
      Produk pilihan (${rows.length})
    </h2>
    ${rows.map(x => { const f = farmerOf(x.p); const dateLabel = x.pickupDate ? new Date(x.pickupDate + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : 'Belum dipilih'; return `<div class="cart-item">
  <img src="${esc(x.p.image || defaultProductImage(x.p.category))}" alt="${esc(x.p.name)}">
  <div class="cart-item-copy">
    <h4>
      ${esc(x.p.name)}
    </h4>
    <small>${esc(x.p.seller)} · ${money(x.p.price)}/kg</small><strong>${money(x.p.price * x.qty)}</strong>
    <div class="cart-pickup-mini">
      📍 ${esc(f.location)}<br>🗓 ${dateLabel} · ${esc(x.pickupTime || 'Jam belum dipilih')}
    </div>
    <a class="text-link" href="product.html?id=${x.p.id}">Atur jadwal pengambilan →</a>
  </div>
  <div class="cart-item-controls">
    <div class="qty">
      <button type="button" data-cart-delta="-1" data-cart-id="${x.p.id}" aria-label="Kurangi jumlah ${esc(x.p.name)}">−</button><span>${x.qty}</span><button type="button" data-cart-delta="1" data-cart-id="${x.p.id}" aria-label="Tambah jumlah ${esc(x.p.name)}" ${x.qty >= Number(x.p.stock) ? 'disabled' : ''}>+</button>
    </div>
    <button class="cart-remove-btn" type="button" data-cart-remove="${x.p.id}">Hapus</button>
  </div>
</div>`; }).join('')}
  </div>
  <aside class="panel cart-summary">
    <h2>
      Ringkasan pesanan
    </h2>
    <div class="summary-line">
      <span>Jumlah item</span><strong>${totalQty} kg</strong>
    </div>
    <div class="summary-line">
      <span>Jenis komoditas</span><strong>${rows.length}</strong>
    </div>
    <div class="summary-line total">
      <span>Total sementara</span><strong>${money(total)}</strong>
    </div>
    <div class="demo-note">
      Pastikan setiap produk sudah memiliki tanggal dan jam pengambilan. Jadwal akhir tetap perlu dikonfirmasi oleh petani.
    </div>
    <button class="btn btn-primary" id="checkoutBtn" type="button">Konfirmasi pesanan ↗</button>
  </aside>
</div>` : `<div class="empty-state"><div style="font-size:34px">🛒</div><strong>Keranjang masih kosong</strong><p>Yuk, temukan hasil panen yang kamu butuhkan.</p><a class="btn btn-primary btn-small" href="catalog.html">Mulai belanja</a></div>`}
  </div>
</section>`;
    }
    function ordersPage() {
        const rows = read('ltd-orders', []);
        return `<section class="page">
  <div class="container">
    <div class="page-heading">
      <div>
        <div class="breadcrumb">
          <a href="index.html">Beranda</a> / Akun / Riwayat
        </div>
        <h1>
          Riwayat pesanan
        </h1>
        <p>
          Pantau status permintaan dan jadwal pengambilan dari petani.
        </p>
      </div>
      <a class="btn btn-light btn-small" href="profile.html">← Kembali ke profil</a>
    </div>
    ${rows.length ? `<div class="panel table-wrap"><table class="data-table"><thead><tr><th>No. pesanan</th><th>Tanggal</th><th>Jumlah</th><th>Produk & pengambilan</th><th>Total</th><th>Status</th></tr></thead><tbody>${rows.map(x => { const orderItems = Array.isArray(x.items) && x.items.some(item => item && typeof item === 'object') ? x.items : null; const qty = orderItems ? orderItems.reduce((sum, item) => sum + Number(item.qty || 0), 0) : Number(x.items) || 0; const pickup = orderItems ? orderItems.map(z => `${esc(z.product)} · ${Number(z.qty || 0).toLocaleString('id-ID')} kg<br><small>${esc(z.farmer || 'Petani')} · ${esc(z.pickupDateLabel || z.date || '—')} · ${esc(z.pickupTime || z.time || '—')}</small>`).join('<hr>') : (x.pickups || []).map(z => `${esc(z.product || 'Produk')} · ${esc(z.farmer)}<br><small>${esc(z.date)} · ${esc(z.time)} · ${esc(z.location)}</small>`).join('<hr>'); const status = orderItems ? orderItems.map(z => orderStatusLabel(z.status)).filter((v, i, a) => a.indexOf(v) === i).join(', ') : 'Menunggu konfirmasi'; return `<tr><td><strong>${esc(x.code)}</strong></td><td>${esc(x.date)}</td><td>${qty.toLocaleString('id-ID')} kg</td><td>${pickup || '—'}</td><td>${money(x.total)}</td><td><span class="status ${status === 'Ditolak' ? 'danger' : status === 'Selesai' ? '' : 'gold'}">${esc(status)}</span></td></tr>`; }).join('')}</tbody></table></div>` : `<div class="empty-state"><div style="font-size:35px">📦</div><strong>Belum ada pesanan</strong><p>Pesanan yang kamu konfirmasi akan muncul di sini.</p><a class="btn btn-primary btn-small" href="catalog.html">Mulai belanja</a></div>`}
  </div>
</section>`;
    }
    function sellerOrdersPage() {
        const user = getDemoUser();
        const all = read('ltd-orders', []);
        const rows = all.map(order => ({ order, items: orderItemsForSeller(order, user?.name) })).filter(row => row.items.length);
        const itemCount = rows.reduce((sum, row) => sum + row.items.length, 0);
        const pendingCount = rows.reduce((sum, row) => sum + row.items.filter(item => !item._legacy && (item.status || 'pending') === 'pending').length, 0);
        return `<section class="page seller-orders-page">
  <div class="container">
    <div class="page-heading">
      <div>
        <div class="breadcrumb">
          <a href="dashboard.html">Penjual</a> / Pesanan masuk
        </div>
        <h1>
          Pesanan masuk
        </h1>
        <p>
          Lihat pesanan pembeli untuk komoditas yang kamu tawarkan dan perbarui statusnya.
        </p>
      </div>
      <div class="seller-dashboard-actions">
        <a class="btn btn-light btn-small" href="dashboard.html">← Dashboard</a><a class="btn btn-primary btn-small" href="products.html">＋ Tambah komoditas</a>
      </div>
    </div>
    <div class="seller-order-overview">
      <div class="seller-order-metric">
        <span>🧾</span>
        <div>
          <small>Baris pesanan</small><strong>${itemCount}</strong>
        </div>
      </div>
      <div class="seller-order-metric">
        <span>⏳</span>
        <div>
          <small>Perlu dikonfirmasi</small><strong>${pendingCount}</strong>
        </div>
      </div>
      <div class="seller-order-metric">
        <span>📦</span>
        <div>
          <small>Total transaksi tercatat</small><strong>${rows.length}</strong>
        </div>
      </div>
    </div>
    ${rows.length ? `<div class="seller-order-list">${rows.map(({ order, items }) => `<article class="panel seller-order-card">
  <div class="seller-order-head">
    <div>
      <span class="section-kicker">PESANAN PEMBELI</span>
      <h2>
        ${esc(order.code || 'Pesanan')}
      </h2>
      <small>${esc(order.date || 'Tanggal tidak tersedia')}</small>
    </div>
    <span class="seller-order-count">${items.length} produk</span>
  </div>
  <div class="seller-order-buyer">
    <div class="seller-order-buyer-avatar">
      ${esc((order.buyer?.name || order.buyerName || 'P').slice(0, 1).toUpperCase())}
    </div>
    <div>
      <strong>${esc(order.buyer?.name || order.buyerName || 'Pembeli')}</strong><small>${esc(order.buyer?.phone || order.buyerPhone || 'Nomor telepon belum diisi')}</small><small>${esc(order.buyer?.location || 'Lokasi pembeli belum diisi')}</small>
    </div>
  </div>
  <div class="seller-order-items">
    ${items.map(item => { const product = products().find(p => Number(p.id) === Number(item.productId)); const photo = product?.image || ''; const status = item.status || 'pending'; return `<div class="seller-order-item"><div class="seller-order-product">${photo ? `<img src="${esc(photo)}" alt="${esc(item.product || product?.name || 'Produk')}">` : '<div class="seller-order-product-placeholder">🌾</div>'}<div><strong>${esc(item.product || product?.name || 'Produk')}</strong><small>${Number(item.qty || 0) ? Number(item.qty).toLocaleString('id-ID') + ' kg' : 'Jumlah tidak tersedia'} · ${money(item.price || 0)}/kg</small><small>Pengambilan: ${esc(item.pickupDateLabel || item.date || '—')} · ${esc(item.pickupTime || item.time || '—')}</small><small>Lokasi: ${esc(item.location || '—')}</small></div></div><div class="seller-order-item-total"><strong>${item.subtotal != null ? money(item.subtotal) : '—'}</strong>${item._legacy ? '<span class="status">Data pesanan lama</span>' : `<label class="seller-order-status-label" for="status-${esc(order.code)}-${esc(item.productId)}">Status</label><select id="status-${esc(order.code)}-${esc(item.productId)}" data-order-status data-order-code="${esc(order.code)}" data-product-id="${Number(item.productId)}"><option value="pending" ${status === 'pending' ? 'selected' : ''}>Menunggu konfirmasi</option><option value="accepted" ${status === 'accepted' ? 'selected' : ''}>Diterima petani</option><option value="ready" ${status === 'ready' ? 'selected' : ''}>Siap diambil</option><option value="completed" ${status === 'completed' ? 'selected' : ''}>Selesai</option><option value="rejected" ${status === 'rejected' ? 'selected' : ''}>Ditolak</option></select>`}</div></div>`; }).join('')}
  </div>
  <div class="seller-order-total">
    <span>Total pesanan dari toko ini</span><strong>${money(items.reduce((sum, item) => sum + Number(item.subtotal || 0), 0))}</strong>
  </div>
</article>`).join('')}</div>` : `<div class="empty-state seller-orders-empty">
  <div style="font-size:35px">
    📬
  </div>
  <strong>Belum ada pesanan masuk</strong>
  <p>
    Pesanan pembeli akan muncul di sini setelah mereka menyelesaikan checkout untuk produk milikmu.
  </p>
  <a class="btn btn-green btn-small" href="products.html">Periksa komoditas saya</a>
</div>`}
    <p class="security-note">
      Status pesanan tersimpan di browser yang sama pada mode prototype. Untuk operasional nyata, status dan notifikasi harus diproses melalui backend.
    </p>
  </div>
</section>`;
    }
    function loginPage() { return `<section class="login-landing">
  <div class="login-landing-card">
    <span class="section-kicker">LUMBUNG TANI DIGITAL</span>
    <h1>
      Selamat datang kembali.
    </h1>
    <p>
      Masuk untuk mengelola akun, menemukan hasil panen, dan mengatur pengambilan langsung dari petani.
    </p>
    <button class="btn btn-primary" id="loginPageOpen">Buka jendela login ↗</button><a class="text-link" href="catalog.html">Jelajahi katalog sebagai tamu</a>
  </div>
</section>`; }
    function sellerDashboard() {
        const u = getDemoUser();
        const mine = products().filter(p => p.owner === u?.name || p.seller === u?.name);
        const photo = accountPhoto(u);
        const allOrders = read('ltd-orders', []);
        const sellerOrders = allOrders.map(order => ({ order, items: orderItemsForSeller(order, u?.name) })).filter(row => row.items.length);
        const incomingItems = sellerOrders.reduce((sum, row) => sum + row.items.length, 0);
        const pendingItems = sellerOrders.reduce((sum, row) => sum + row.items.filter(item => !item._legacy && (item.status || 'pending') === 'pending').length, 0);
        return `<section class="page seller-dashboard-page">
  <div class="container">
    <div class="page-heading">
      <div>
        <div class="breadcrumb">
          Penjual / Dashboard
        </div>
        <h1>
          Dashboard petani
        </h1>
        <p>
          Kelola profil toko, pantau pesanan pembeli, dan atur hasil panenmu.
        </p>
      </div>
      <div class="seller-dashboard-actions">
        <a class="btn btn-primary btn-small" href="products.html">＋ Tambah komoditas</a><a class="btn btn-light btn-small" href="#" data-logout>Keluar</a>
      </div>
    </div>
    <div class="panel seller-account-panel">
      <div class="seller-account-identity">
        <div class="seller-account-photo">
          ${photo ? `<img src="${esc(photo)}" alt="Foto profil ${esc(u?.name || 'Penjual')}" data-photo-preview>` : '<span data-photo-placeholder>♙</span>'}
        </div>
        <div>
          <span class="section-kicker">PENGELOLA TOKO</span>
          <h2>
            ${esc(u?.name || 'Akun penjual')}
          </h2>
          <p>
            Perbarui identitas toko agar pembeli mengenali petani yang menawarkan hasil panen.
          </p>
        </div>
        <span class="seller-account-role">Akun petani</span>
      </div>
      <form id="sellerProfileForm" class="seller-profile-form">
        <div class="field">
          <label for="sellerDisplayName">Nama penjual</label><input id="sellerDisplayName" name="displayName" value="${esc(u?.name || '')}" required maxlength="60" placeholder="Nama petani atau toko">
        </div>
        <div class="field seller-profile-photo-field">
          <label>Foto profil toko</label>
          <div class="seller-profile-photo-control">
            <label class="file-pick-button file-pick-compact" for="sellerPhotoInput">Pilih foto</label><input class="visually-hidden-file" id="sellerPhotoInput" type="file" name="profilePhoto" accept="image/jpeg,image/png,image/webp" data-photo-input><small>JPG, PNG, WebP · maks. 6 MB</small>
          </div>
        </div>
        <button class="btn btn-green" type="submit">Simpan profil</button>
      </form>
      <div class="seller-profile-shortcuts" aria-label="Akses cepat toko petani">
        <a class="seller-profile-shortcut" href="products.html"><span class="seller-shortcut-icon" aria-hidden="true">▦</span><span class="seller-shortcut-copy"><strong>Komoditas saya</strong><small>Lihat dan edit ${mine.length} produk yang kamu miliki</small></span><span class="seller-shortcut-arrow" aria-hidden="true">↗</span></a><a class="seller-profile-shortcut seller-profile-shortcut-add" href="products.html"><span class="seller-shortcut-icon" aria-hidden="true">＋</span><span class="seller-shortcut-copy"><strong>Tambah komoditas</strong><small>Terbitkan hasil panen baru</small></span><span class="seller-shortcut-arrow" aria-hidden="true">↗</span></a><a class="seller-profile-shortcut seller-profile-shortcut-orders" href="orders.html"><span class="seller-shortcut-icon" aria-hidden="true">▤</span><span class="seller-shortcut-copy"><strong>Pesanan masuk</strong><small>${incomingItems} item pesanan · ${pendingItems} perlu konfirmasi</small></span><span class="seller-shortcut-arrow" aria-hidden="true">↗</span></a>
      </div>
    </div>
    <div class="stats-grid seller-stats">
      <div class="stat-card">
        <small>Produk saya</small><strong>${mine.length}</strong><span>Komoditas aktif</span>
      </div>
      <div class="stat-card">
        <small>Pesanan masuk</small><strong>${incomingItems}</strong><span>Produk yang dipesan pembeli</span>
      </div>
      <div class="stat-card">
        <small>Perlu konfirmasi</small><strong>${pendingItems}</strong><span>Menunggu respons petani</span>
      </div>
      <div class="stat-card">
        <small>Transaksi</small><strong>${sellerOrders.length}</strong><span>Nomor pesanan terkait toko</span>
      </div>
    </div>
    <div class="seller-inventory-head">
      <div>
        <span class="section-kicker">INVENTARIS TOKO</span>
        <h2>
          Produk yang dikelola
        </h2>
        <p>
          Perbarui harga, stok, kategori, dan foto hasil panen.
        </p>
      </div>
      <a class="btn btn-green btn-small" href="products.html">Kelola semua produk ↗</a>
    </div>
    ${mine.length ? `<div class="seller-product-grid">${mine.map(p => `<article class="seller-product-card">
  <img src="${esc(p.image || defaultProductImage(p.category))}" alt="${esc(p.name)}" loading="lazy">
  <div class="seller-product-card-body">
    <div class="seller-product-meta">
      <span class="tag">${esc(p.category)}</span><span class="status">Tersedia</span>
    </div>
    <h3>
      ${esc(p.name)}
    </h3>
    <p>
      ${money(p.price)} / kg · Stok ${Number(p.stock).toLocaleString('id-ID')} kg
    </p>
    <div class="seller-product-card-actions">
      <a class="btn btn-light btn-small" href="../product.html?id=${p.id}">Lihat</a><a class="btn btn-green btn-small" href="products.html?edit=${p.id}">✎ Edit</a>
    </div>
  </div>
</article>`).join('')}</div>` : `<div class="seller-empty-state">
  <div class="seller-empty-icon">
    🌱
  </div>
  <h3>
    Belum ada produk yang diterbitkan
  </h3>
  <p>
    Tambahkan foto dan informasi hasil panen pertamamu agar bisa ditemukan pembeli.
  </p>
  <a class="btn btn-primary" href="products.html">＋ Tambah komoditas pertama</a>
</div>`}
    <p class="security-note">
      Data pada prototype disimpan di browser ini. Untuk transaksi produksi, diperlukan penyimpanan dan verifikasi melalui backend.
    </p>
  </div>
</section>`;
    }
    function sellerProducts() {
        const u = getDemoUser();
        const mine = products().filter(p => p.owner === u?.name || p.seller === u?.name);
        const editId = Number(getParam('edit') || 0);
        const editing = mine.find(p => Number(p.id) === editId) || null;
        const editCategory = editing?.category || 'Padi';
        return `<section class="page seller-products-page">
  <div class="container">
    <div class="page-heading">
      <div>
        <div class="breadcrumb">
          <a href="dashboard.html">Penjual</a> / Produk
        </div>
        <h1>
          Komoditas saya
        </h1>
        <p>
          Lihat seluruh hasil panen milikmu, lalu pilih produk untuk melihat, mengedit, atau menghapusnya.
        </p>
      </div>
      <a class="btn btn-light btn-small" href="dashboard.html">← Kembali ke profil</a>
    </div>
    <div class="seller-products-layout">
      <div class="panel seller-product-form-panel">
        <div class="panel-heading-copy">
          <span class="section-kicker">TOKO SAYA</span>
          <h2>
            ${editing ? 'Edit komoditas' : 'Tambah komoditas baru'}
          </h2>
          <p>
            Lengkapi foto dan informasi agar pembeli mudah mengenali hasil panenmu.
          </p>
        </div>
        <form id="sellerProductForm">
          <input type="hidden" name="productId" value="${editing?.id || ''}">
          <div class="field full product-photo-field">
            <label>Foto cover utama</label>
            <div class="product-photo-picker">
              <div class="product-photo-preview" data-product-cover-preview>
                ${editing?.image ? `<img src="${esc(editing.image)}" alt="Pratinjau cover ${esc(editing.name)}">` : '<span aria-hidden="true">🌾</span>'}
              </div>
              <div class="product-photo-copy">
                <strong>Foto utama produk</strong><label class="file-pick-button" for="sellerProductCoverInput">Pilih foto cover</label><input class="visually-hidden-file" id="sellerProductCoverInput" name="productCover" type="file" accept="image/jpeg,image/png,image/webp" data-product-cover-input ${editing ? '' : 'required'}><small>Foto ini menjadi cover di katalog dan foto besar pada detail produk. JPG, PNG, WebP · maks. 6 MB.</small>
              </div>
            </div>
          </div>
          <div class="field full product-gallery-field">
            <label for="sellerProductGalleryInput">Foto pendukung <span class="optional-label">(opsional)</span></label>
            <div class="product-gallery-upload">
              <div class="product-gallery-preview" data-product-gallery-preview>
                ${(editing?.gallery || []).filter(photo => photo && photo !== editing?.image).slice(0, 4).map((photo, i) => `<div class="product-gallery-preview-item" data-saved-gallery><img src="${esc(photo)}" alt="Foto pendukung ${i + 1}"><span>Foto ${i + 1}</span></div>`).join('') || '<p class="product-gallery-empty">Belum ada foto pendukung.</p>'}
              </div>
              <label class="file-pick-button" for="sellerProductGalleryInput">＋ Tambah foto pendukung</label><input class="visually-hidden-file" id="sellerProductGalleryInput" name="productGallery" type="file" accept="image/jpeg,image/png,image/webp" multiple data-product-gallery-input><small>Pilih hingga 4 foto tambahan. JPG, PNG, WebP · maksimal 6 MB per foto.</small>
            </div>
          </div>
          <div class="form-grid">
            <div class="field full">
              <label for="sellerProductName">Nama produk</label><input id="sellerProductName" name="name" value="${esc(editing?.name || '')}" required maxlength="80" placeholder="Contoh: Padi premium">
            </div>
            <div class="field">
              <label for="sellerProductCategory">Kategori komoditas</label><select id="sellerProductCategory" name="category">${categoryOptions(editCategory)}</select>
            </div>
            <div class="field">
              <label>Harga per kg (Rp)</label><input name="price" type="number" min="1" value="${editing?.price || ''}" required>
            </div>
            <div class="field">
              <label>Stok (kg)</label><input name="stock" type="number" min="1" value="${editing?.stock || ''}" required>
            </div>
            <div class="field full">
              <label>Lokasi</label><input name="location" value="${esc(editing?.location || 'Desa Tani Makmur')}" required>
            </div>
            <div class="field full">
              <label>Deskripsi</label><textarea name="description" placeholder="Deskripsikan kualitas dan kondisi hasil panen...">${esc(editing?.description || '')}</textarea>
            </div>
          </div>
          <div class="seller-form-actions">
            <button class="btn btn-green" type="submit">${editing ? 'Simpan perubahan' : 'Terbitkan produk'}</button>${editing ? '<a class="btn btn-light" href="products.html">Batal edit</a>' : ''}
          </div>
        </form>
      </div>
      <div class="panel seller-product-list-panel">
        <div class="seller-product-list-heading">
          <div>
            <span class="section-kicker">INVENTARIS</span>
            <h2>
              Daftar produk saya
            </h2>
            <p>
              ${mine.length} produk dikelola oleh akun ini
            </p>
          </div>
          <span class="seller-product-count">${mine.length}</span>
        </div>
        ${mine.length ? `<div class="seller-managed-list">${mine.map(p => `<article class="seller-managed-item">
  <img src="${esc(p.image || defaultProductImage(p.category))}" alt="${esc(p.name)}" loading="lazy">
  <div class="seller-managed-copy">
    <span class="tag">${esc(p.category)}</span>
    <h3>
      ${esc(p.name)}
    </h3>
    <p>
      ${money(p.price)} / kg · ${Number(p.stock).toLocaleString('id-ID')} kg
    </p>
  </div>
  <div class="seller-managed-actions">
    <button class="tiny-btn" type="button" data-seller-edit="${p.id}">Edit</button><button class="tiny-btn danger" type="button" data-seller-delete="${p.id}">Hapus</button>
  </div>
</article>`).join('')}</div>` : `<div class="empty-state"><strong>Belum ada produk</strong><span>Produk yang kamu terbitkan akan muncul di sini.</span></div>`}
      </div>
    </div>
  </div>
</section>`;
    }
    // Admin console: real access must be confirmed by a server session. Preview mode is read-only.
    let adminMode = 'preview';
    let adminData = null;
    let adminDataError = '';
    const demoAdminUsers = [{ name: 'Admin Desa', email: 'admin@lumbungtani.local', role: 'Administrator', status: 'Aktif' }, { name: 'Bambang Susnino', email: 'bambang@example.test', role: 'Penjual', status: 'Aktif' }, { name: 'Joto Wiroro', email: 'joto@example.test', role: 'Penjual', status: 'Aktif' }, { name: 'Buyer Username', email: 'buyer@example.test', role: 'Pembeli', status: 'Aktif' }];
    const demoAdminOrders = [{ code: 'LTD-000128', buyer: 'Buyer Username', product: 'Beras / Gabah Padi', total: 80000, status: 'Menunggu' }, { code: 'LTD-000127', buyer: 'Warung Makmur', product: 'Cabai Merah Keriting', total: 160000, status: 'Diproses' }, { code: 'LTD-000126', buyer: 'Restoran Desa', product: 'Bawang Merah', total: 280000, status: 'Selesai' }];
    async function adminAccess() {
        if (sessionStorage.getItem('ltd-admin-preview') === '1')
            return { mode: 'preview', user: { name: 'Admin Preview', role: 'admin' } };
        try {
            const res = await fetch('/api/auth/session', { credentials: 'include', headers: { 'Accept': 'application/json' } });
            if (res.ok) {
                const data = await res.json();
                if (data?.user?.role === 'admin')
                    return { mode: 'live', user: data.user };
            }
        }
        catch (e) { }
        location.replace('login.html?reason=auth');
        return null;
    }
    function adminNav(active) { return `<aside class="admin-sidebar">
  <div class="admin-menu-title">
    Menu Admin
  </div>
  <div class="admin-nav-group">
    <a class="${active === 'dashboard' ? 'active' : ''}" href="index.html">Dashboard</a>
  </div>
  <div class="admin-nav-group">
    <a class="${['products', 'prices'].includes(active) ? 'active' : ''}" href="products.html">Product</a>
    <div class="admin-subnav">
      <a class="${active === 'prices' ? 'active' : ''}" href="prices.html">Atur Harga</a><a class="${active === 'products' ? 'active' : ''}" href="products.html">Tambah Komoditas</a><a href="products.html#categories">Kelola Kategori</a>
    </div>
  </div>
  <div class="admin-nav-group">
    <a class="${['users', 'orders'].includes(active) ? 'active' : ''}" href="users.html">Account & Transaksi</a>
    <div class="admin-subnav">
      <a class="${active === 'users' ? 'active' : ''}" href="users.html">Kelola Akun</a><a class="${active === 'orders' ? 'active' : ''}" href="orders.html">Pesanan</a>
    </div>
  </div>
  <div class="admin-nav-group">
    <a class="${active === 'account' ? 'active' : ''}" href="account.html">Account</a>
    <div class="admin-subnav">
      <a href="account.html" class="${active === 'account' ? 'active' : ''}">Edit Akun</a>
    </div>
  </div>
  <div class="admin-nav-group">
    <a href="../catalog.html">Lihat katalog</a><a href="../profile.html">Profil pengguna</a><a href="../index.html">↗ Website</a><a href="#" data-admin-logout>Keluar admin</a>
  </div>
</aside>`; }
    function adminBanner(mode) { return mode === 'preview' ? `<div class="admin-preview-banner"><strong>Mode pratinjau admin.</strong> Pengaturan kategori dapat dicoba dan tersimpan di browser ini. Pengelolaan produk, akun, dan transaksi tetap memerlukan sesi admin serta API backend.</div>` : ''; }
    function adminRows(key, demo) {
        if (adminMode === 'preview')
            return demo;
        if (Array.isArray(adminData))
            return adminData;
        if (Array.isArray(adminData?.[key]))
            return adminData[key];
        if (Array.isArray(adminData?.data?.[key]))
            return adminData.data[key];
        return [];
    }
    function adminStats() { const metrics = adminData?.metrics || adminData?.data?.metrics || {}; const productRows = adminRows('products', products()); const userRows = adminRows('users', demoAdminUsers); const orderRows = adminRows('orders', demoAdminOrders); return `<div class="stats-grid">
  <div class="stat-card">
    <small>Total komoditas</small><strong>${metrics.products ?? productRows.length}</strong>
  </div>
  <div class="stat-card">
    <small>Akun terdaftar</small><strong>${metrics.users ?? userRows.length}</strong>
  </div>
  <div class="stat-card">
    <small>Pesanan masuk</small><strong>${metrics.orders ?? orderRows.length}</strong>
  </div>
  <div class="stat-card">
    <small>Petani aktif</small><strong>${metrics.activeSellers ?? (adminMode === 'preview' ? '50+' : '—')}</strong>
  </div>
</div>`; }
    function adminPageShell(title, desc, active, mode, body) { const apiNotice = mode === 'live' && adminDataError ? `<div class="demo-note">Data admin belum dapat dimuat: ${esc(adminDataError)}. Pastikan endpoint API tersedia. Data demo tidak ditampilkan sebagai data produksi.</div>` : ''; return `<section class="container admin-shell">${adminNav(active)}<div class="admin-content"><div class="admin-titlebar"><div><div class="breadcrumb">Administrator / ${esc(title)}</div><h1>${esc(title)}</h1><p>${esc(desc)}</p></div><span class="tag">ADMIN CONSOLE</span></div>${adminBanner(mode)}${apiNotice}${body}</div></section>`; }
    function adminDashboard(mode) { const rows = adminRows('products', products()).slice(0, 4); return adminPageShell('Dashboard', 'Pantau aktivitas marketplace dan akses seluruh bagian website.', 'dashboard', mode, `${adminStats()}
<div class="admin-card">
  <h3 style="font-family:'Plus Jakarta Sans';font-size:14px">
    Ikhtisar website
  </h3>
  <p style="font-size:10px;color:var(--muted);line-height:1.7">
    Administrator dapat memantau komoditas, harga, akun penjual/pembeli, serta pesanan. Menu di sebelah kiri mengikuti struktur rancangan Figma.
  </p>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>
            Komoditas terbaru
          </th>
          <th>
            Petani
          </th>
          <th>
            Harga/kg
          </th>
          <th>
            Stok
          </th>
        </tr>
      </thead>
      <tbody>
        ${rows.map(p => `<tr><td><div class="table-product"><img src="${p.image || img.rice}" alt="">${esc(p.name)}</div></td><td>${esc(p.seller || p.sellerName || '—')}</td><td>${money(p.price)}</td><td>${p.stock} kg</td></tr>`).join('')}
      </tbody>
    </table>
  </div>
</div>`); }
    function adminProducts(mode) {
        const rows = adminRows('products', products());
        const categories = availableCategories();
        const categoryPanel = `<div class="admin-card admin-category-card" id="categories">
  <div class="section-head">
    <div>
      <h3 style="font-family:'Plus Jakarta Sans';font-size:14px;margin:0">
        Jenis kategori komoditas
      </h3>
      <p class="section-desc">
        Atur kategori yang akan muncul pada pilihan petani saat menambahkan produk.
      </p>
    </div>
    <span class="tag">${categories.length} kategori</span>
  </div>
  <form id="adminCategoryForm" class="admin-category-form">
    <div class="field">
      <label for="adminCategoryName">Nama kategori baru</label><input id="adminCategoryName" name="categoryName" maxlength="35" placeholder="Contoh: Melon" required>
    </div>
    <button class="btn btn-primary btn-small" type="submit">＋ Tambah kategori</button>
  </form>
  <div class="admin-category-list">
    ${categories.map(category => { const used = products().filter(p => String(p.category || '').toLowerCase() === category.toLowerCase()).length; return `<div class="admin-category-row"><span class="admin-category-name">${esc(category)}</span><small>${used} produk</small><button type="button" class="tiny-btn danger" data-category-delete="${esc(category)}" ${categories.length <= 1 ? 'disabled' : ''}>Hapus</button></div>`; }).join('')}
  </div>
  <p class="security-note">
    Kategori dapat dihapus dari pilihan petani meskipun sudah dipakai produk; produk lama tidak ikut terhapus dan perlu diedit bila ingin dipindahkan. Daftar tersimpan di browser yang sama.
  </p>
</div>`;
        const disabled = mode !== 'live' ? 'disabled' : '';
        return adminPageShell('Tambah & Kelola Komoditas', 'Kelola daftar hasil panen dan pilihan kategori yang tersedia bagi petani.', 'products', mode, `${categoryPanel}
<div class="admin-card">
  <div class="section-head">
    <div>
      <h3 style="font-family:'Plus Jakarta Sans';font-size:14px;margin:0">
        Daftar komoditas
      </h3>
      <p class="section-desc">
        Admin dapat memeriksa dan mengelola produk dari seluruh penjual.
      </p>
    </div>
    <button class="btn btn-primary btn-small" data-admin-action="add-product" ${disabled}>＋ Tambah produk</button>
  </div>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>
            Produk
          </th>
          <th>
            Penjual
          </th>
          <th>
            Kategori
          </th>
          <th>
            Harga/kg
          </th>
          <th>
            Stok
          </th>
          <th>
            Status
          </th>
          <th>
            Aksi
          </th>
        </tr>
      </thead>
      <tbody>
        ${rows.map(p => `<tr>
  <td>
    <div class="table-product">
      <img src="${p.image || img.rice}" alt="">${esc(p.name)}
    </div>
  </td>
  <td>
    ${esc(p.seller || p.sellerName || '—')}
  </td>
  <td>
    ${esc(p.category)}
  </td>
  <td>
    ${money(p.price)}
  </td>
  <td>
    ${p.stock} kg
  </td>
  <td>
    <span class="status">Tayang</span>
  </td>
  <td>
    <div class="actions">
      <button class="tiny-btn" data-product-action="edit" data-product-id="${p.id}" ${disabled}>Edit</button><button class="tiny-btn danger" data-product-action="delete" data-product-id="${p.id}" ${disabled}>Hapus</button>
    </div>
  </td>
</tr>`).join('') || `<tr><td colspan="7">${mode === 'live' ? 'Belum ada data dari server.' : 'Tidak ada komoditas.'}</td></tr>`}
      </tbody>
    </table>
  </div>
  <p class="security-note">
    ${mode === 'live' ? 'Perubahan produk dikirim ke API admin yang terlindungi.' : 'Mode preview: pengelolaan produk dinonaktifkan, tetapi pengaturan kategori tetap dapat diuji pada browser ini.'}
  </p>
</div>`);
    }
    function adminPrices(mode) { const rows = adminRows('products', products()); const disabled = mode !== 'live' ? 'disabled' : ''; return adminPageShell('Atur Harga', 'Tinjau harga komoditas dan lakukan penyesuaian yang disetujui.', 'prices', mode, `<div class="admin-card">
  <h3 style="font-family:'Plus Jakarta Sans';font-size:14px">
    Harga komoditas
  </h3>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>
            Komoditas
          </th>
          <th>
            Harga saat ini
          </th>
          <th>
            Harga baru (Rp/kg)
          </th>
          <th>
            Aksi
          </th>
        </tr>
      </thead>
      <tbody>
        ${rows.map(p => `<tr>
  <td>
    <div class="table-product">
      <img src="${p.image || img.rice}" alt="">${esc(p.name)}
    </div>
  </td>
  <td>
    ${money(p.price)}
  </td>
  <td>
    <input class="price-input" type="number" min="1" value="${p.price}" data-price-input="${p.id}" style="width:120px;padding:8px;border-radius:8px;border:1px solid var(--line)" ${disabled}>
  </td>
  <td>
    <button class="tiny-btn" data-save-price="${p.id}" ${disabled}>Simpan</button>
  </td>
</tr>`).join('') || `<tr><td colspan="4">${mode === 'live' ? 'Belum ada data dari server.' : 'Tidak ada komoditas.'}</td></tr>`}
      </tbody>
    </table>
  </div>
</div>`); }
    function adminUsers(mode) { const rows = adminRows('users', demoAdminUsers); const disabled = mode !== 'live' ? 'disabled' : ''; return adminPageShell('Kelola Akun', 'Tinjau akun pembeli, penjual, dan administrator.', 'users', mode, `<div class="admin-card">
  <h3 style="font-family:'Plus Jakarta Sans';font-size:14px">
    Daftar akun
  </h3>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>
            Nama
          </th>
          <th>
            Email
          </th>
          <th>
            Peran
          </th>
          <th>
            Status
          </th>
          <th>
            Aksi
          </th>
        </tr>
      </thead>
      <tbody>
        ${rows.map((u, i) => `<tr>
  <td>
    <strong>${esc(u.name)}</strong>
  </td>
  <td>
    ${esc(u.email)}
  </td>
  <td>
    ${esc(u.role)}
  </td>
  <td>
    <span class="status">${esc(u.status || 'Aktif')}</span>
  </td>
  <td>
    <button class="tiny-btn" data-user-action="view" data-user-id="${u.id ?? i}" ${disabled}>Detail</button> <button class="tiny-btn danger" data-user-action="suspend" data-user-id="${u.id ?? i}" ${disabled}>Nonaktifkan</button>
  </td>
</tr>`).join('') || `<tr><td colspan="5">${mode === 'live' ? 'Belum ada data dari server.' : 'Tidak ada akun.'}</td></tr>`}
      </tbody>
    </table>
  </div>
  <p class="security-note">
    Akun administrator tidak boleh dibuat melalui registrasi publik. Penambahan/perubahan role admin harus dilakukan melalui proses backend yang terotorisasi.
  </p>
</div>`); }
    function adminOrders(mode) { const rows = adminRows('orders', demoAdminOrders); const disabled = mode !== 'live' ? 'disabled' : ''; return adminPageShell('Pesanan', 'Pantau pesanan yang dibuat pembeli dan status konfirmasinya.', 'orders', mode, `<div class="admin-card">
  <h3 style="font-family:'Plus Jakarta Sans';font-size:14px">
    Seluruh pesanan
  </h3>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>
            Kode
          </th>
          <th>
            Pembeli
          </th>
          <th>
            Produk
          </th>
          <th>
            Total
          </th>
          <th>
            Status
          </th>
          <th>
            Aksi
          </th>
        </tr>
      </thead>
      <tbody>
        ${rows.map(o => `<tr><td><strong>${esc(o.code || o.orderCode)}</strong></td><td>${esc(o.buyer || o.buyerName)}</td><td>${esc(o.product || o.productName)}</td><td>${money(o.total)}</td><td><span class="status ${(o.status || 'Menunggu') === 'Menunggu' ? 'gold' : ''}">${esc(o.status || 'Menunggu')}</span></td><td><button class="tiny-btn" data-order-action="detail" data-order-id="${o.id ?? o.code ?? ''}" ${disabled}>Detail</button></td></tr>`).join('') || `<tr><td colspan="6">${mode === 'live' ? 'Belum ada data dari server.' : 'Belum ada pesanan.'}</td></tr>`}
      </tbody>
    </table>
  </div>
</div>`); }
    function adminAccount(mode) { const disabled = mode !== 'live' ? 'disabled' : ''; const account = adminData?.account || adminData?.user || adminData?.data?.account || adminData?.data?.user || {}; return adminPageShell('Edit Akun', 'Kelola informasi profil administrator yang sedang masuk.', 'account', mode, `<div class="admin-card">
  <div class="admin-profile-form">
    <h3 style="font-family:'Plus Jakarta Sans';font-size:14px">
      Informasi administrator
    </h3>
    <form id="adminAccountForm">
      <div class="field">
        <label>Nama tampilan</label><input name="name" value="${esc(account.name || 'Administrator Lumbung Tani')}" ${disabled}>
      </div>
      <div class="field">
        <label>Email admin</label><input name="email" type="email" value="${esc(account.email || 'admin@lumbungtani.id')}" ${disabled}>
      </div>
      <button class="btn btn-green" type="submit" ${disabled}>Simpan perubahan</button>
    </form>
    <p class="security-note">
      Penggantian password harus memakai alur reset khusus dari penyedia autentikasi, bukan form profil umum.
    </p>
  </div>
</div>`); }
    async function renderAdmin() {
        const access = await adminAccess();
        if (!access || !pageRoot)
            return;
        const page = document.body.dataset.adminPage || 'dashboard';
        adminMode = access.mode;
        adminData = null;
        adminDataError = '';
        if (access.mode === 'live') {
            const endpoint = { dashboard: '/api/admin/overview', products: '/api/admin/products', prices: '/api/admin/products', users: '/api/admin/users', orders: '/api/admin/orders', account: '/api/admin/account' }[page] || '/api/admin/overview';
            try {
                const response = await fetch(endpoint, { credentials: 'include', headers: { 'Accept': 'application/json' } });
                if (!response.ok)
                    throw new Error(`API ${response.status}`);
                adminData = await response.json();
            }
            catch (err) {
                adminDataError = err.message || 'Koneksi API gagal';
            }
        }
        const map = { dashboard: adminDashboard, products: adminProducts, prices: adminPrices, users: adminUsers, orders: adminOrders, account: adminAccount };
        pageRoot.innerHTML = (map[page] || adminDashboard)(access.mode);
        document.body.classList.add('admin-view');
        bindAdmin(access);
    }
    function bindAdmin(access) {
        document.querySelectorAll('[data-admin-logout]').forEach(x => x.addEventListener('click', async (e) => {
            e.preventDefault();
            sessionStorage.removeItem('ltd-admin-preview');
            if (access.mode === 'live') {
                try {
                    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include', headers: { 'Accept': 'application/json', 'X-CSRF-Token': await csrfToken() } });
                }
                catch { }
            }
            location.href = 'login.html';
        }));
        const refreshAdminProducts = () => { pageRoot.innerHTML = adminProducts(access.mode); bindAdmin(access); };
        document.getElementById('adminCategoryForm')?.addEventListener('submit', e => {
            e.preventDefault();
            const input = e.currentTarget.elements.categoryName;
            const name = String(input?.value || '').trim();
            if (!name) {
                showToast('Masukkan nama kategori terlebih dahulu.');
                return;
            }
            const rows = availableCategories();
            if (rows.some(item => item.toLowerCase() === name.toLowerCase())) {
                showToast('Kategori tersebut sudah tersedia.');
                input.focus();
                return;
            }
            rows.push(name);
            saveCategories(rows);
            refreshAdminProducts();
            showToast('Kategori berhasil ditambahkan.', 'success');
        });
        document.querySelectorAll('[data-category-delete]').forEach(button => button.addEventListener('click', () => {
            const name = button.dataset.categoryDelete;
            const rows = availableCategories();
            const used = products().filter(item => String(item.category || '').toLowerCase() === String(name).toLowerCase()).length;
            if (rows.length <= 1) {
                showToast('Minimal harus tersedia satu kategori.');
                return;
            }
            if (!confirm(`Hapus kategori \"${name}\" dari pilihan petani?${used ? `\n\nKategori ini masih dipakai ${used} produk. Produk tersebut tidak akan terhapus, tetapi label kategorinya perlu diperbarui bila ingin memakai kategori aktif.` : ''}`))
                return;
            saveCategories(rows.filter(item => item.toLowerCase() !== name.toLowerCase()));
            refreshAdminProducts();
            showToast('Kategori berhasil dihapus.', 'success');
        }));
        document.querySelectorAll('[data-admin-action],[data-product-action],[data-save-price],[data-user-action],[data-order-action]').forEach(btn => btn.addEventListener('click', async () => {
            if (access.mode !== 'live') {
                showToast('Mode preview: perubahan admin dinonaktifkan');
                return;
            }
            const action = btn.dataset.adminAction;
            if (action === 'add-product') {
                showProductForm(access);
                return;
            }
            if (btn.dataset.productAction === 'edit') {
                const id = btn.dataset.productId;
                const item = adminRows('products', products()).find(p => String(p.id) === String(id));
                if (item)
                    showProductForm(access, item);
                return;
            }
            if (btn.dataset.productAction === 'delete') {
                if (!confirm('Hapus komoditas ini?'))
                    return;
                await apiAdmin(`/api/admin/products/${encodeURIComponent(btn.dataset.productId)}`, { method: 'DELETE' });
                location.reload();
                return;
            }
            if (btn.dataset.savePrice) {
                const id = Number(btn.dataset.savePrice);
                const price = Number(document.querySelector(`[data-price-input="${id}"]`)?.value);
                if (!price || price < 1) {
                    showToast('Harga tidak valid');
                    return;
                }
                await apiAdmin('/api/admin/prices', { method: 'PATCH', body: { productId: id, price } });
            }
            else if (btn.dataset.userAction === 'view') {
                const data = await apiAdmin(`/api/admin/users/${encodeURIComponent(btn.dataset.userId)}`);
                if (data)
                    showObjectDetails('Detail akun', data.user || data);
            }
            else if (btn.dataset.userAction === 'suspend') {
                await apiAdmin(`/api/admin/users/${encodeURIComponent(btn.dataset.userId)}`, { method: 'PATCH', body: { action: 'suspend' } });
                location.reload();
            }
            else if (btn.dataset.orderAction) {
                const data = await apiAdmin(`/api/admin/orders/${encodeURIComponent(btn.dataset.orderId)}`);
                if (data)
                    showObjectDetails('Detail pesanan', data.order || data);
            }
        }));
        const f = document.getElementById('adminAccountForm');
        f?.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (access.mode !== 'live') {
                showToast('Mode preview: perubahan admin dinonaktifkan');
                return;
            }
            const data = Object.fromEntries(new FormData(f));
            await apiAdmin('/api/admin/account', { method: 'PATCH', body: data });
        });
    }
    let csrfCache = '';
    async function csrfToken() {
        if (csrfCache)
            return csrfCache;
        const r = await fetch('/api/auth/csrf', { credentials: 'include', headers: { 'Accept': 'application/json' } });
        if (!r.ok)
            throw new Error('Token CSRF tidak tersedia');
        const d = await r.json();
        csrfCache = d.csrfToken || '';
        if (!csrfCache)
            throw new Error('Token CSRF tidak valid');
        return csrfCache;
    }
    async function apiAdmin(url, { method = 'GET', body } = {}) {
        try {
            const headers = { 'Content-Type': 'application/json', 'Accept': 'application/json' };
            if (method !== 'GET' && method !== 'HEAD')
                headers['X-CSRF-Token'] = await csrfToken();
            const res = await fetch(url, { method, credentials: 'include', headers, body: body ? JSON.stringify(body) : undefined });
            if (!res.ok)
                throw new Error(`Request gagal (${res.status})`);
            showToast(method === 'GET' ? 'Data berhasil dimuat' : 'Perubahan berhasil dikirim ke server');
            return await res.json().catch(() => ({}));
        }
        catch (err) {
            showToast(err.message + ' · API admin belum tersedia');
        }
    }
    function showObjectDetails(title, data) {
        const root = document.createElement('div');
        root.className = 'overlay';
        const entries = Object.entries(data || {}).filter(([k, v]) => !['password', 'passwordHash', 'token', 'secret'].includes(k) && (['string', 'number', 'boolean'].includes(typeof v) || v === null));
        root.innerHTML = `<div class="modal"><div class="modal-head"><h2>${esc(title)}</h2><button class="close-btn" type="button">×</button></div><div class="table-wrap"><table class="data-table"><tbody>${entries.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v ?? '—')}</td></tr>`).join('')}</tbody></table></div></div>`;
        document.body.append(root);
        root.querySelector('.close-btn').onclick = () => root.remove();
        root.addEventListener('click', e => {
            if (e.target === root)
                root.remove();
        });
    }
    function showProductForm(access, product = null) {
        const root = document.createElement('div');
        root.className = 'overlay';
        root.innerHTML = `<div class="modal">
  <div class="modal-head">
    <h2>
      ${product ? 'Edit komoditas' : 'Tambah komoditas'}
    </h2>
    <button class="close-btn" type="button">×</button>
  </div>
  <p class="modal-sub">
    Isi data hasil panen untuk ditampilkan di katalog.
  </p>
  <form id="adminNewProduct">
    <div class="field">
      <label>Nama komoditas</label><input name="name" value="${esc(product?.name || '')}" required>
    </div>
    <div class="form-grid">
      <div class="field">
        <label>Kategori</label><select name="category">${categoryOptions(product?.category || 'Padi')}</select>
      </div>
      <div class="field">
        <label>Harga/kg</label><input name="price" type="number" min="1" value="${product?.price || ''}" required>
      </div>
      <div class="field">
        <label>Stok kg</label><input name="stock" type="number" min="1" value="${product?.stock || ''}" required>
      </div>
      <div class="field">
        <label>Nama penjual</label><input name="seller" value="${esc(product?.seller || '')}" required>
      </div>
      <div class="field full">
        <label>Deskripsi</label><textarea name="description">${esc(product?.description || '')}</textarea>
      </div>
    </div>
    <button class="btn btn-green" type="submit">${product ? 'Simpan perubahan' : 'Simpan'}</button>
  </form>
</div>`;
        document.body.append(root);
        root.querySelector('.close-btn').onclick = () => root.remove();
        root.addEventListener('click', e => {
            if (e.target === root)
                root.remove();
        });
        root.querySelector('form').onsubmit = async (e) => {
            e.preventDefault();
            if (access.mode !== 'live') {
                showToast('Mode preview: perubahan admin dinonaktifkan');
                root.remove();
                return;
            }
            const fd = new FormData(e.target);
            const data = Object.fromEntries(fd);
            const cat = data.category;
            data.price = Number(data.price);
            data.stock = Number(data.stock);
            data.image = cat === 'Padi' ? img.rice : cat === 'Cabai' ? img.chili : cat === 'Bawang' ? img.onion : img.corn;
            try {
                const token = await csrfToken();
                const res = await fetch(product ? `/api/admin/products/${encodeURIComponent(product.id)}` : '/api/admin/products', { method: product ? 'PATCH' : 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'X-CSRF-Token': token }, body: JSON.stringify(data) });
                if (!res.ok)
                    throw new Error('Gagal menambahkan produk');
                showToast(product ? 'Produk berhasil diperbarui' : 'Produk berhasil dikirim ke server');
                root.remove();
                setTimeout(() => location.reload(), 500);
            }
            catch (err) {
                showToast(err.message + ' · API belum tersedia');
            }
        };
    }
    let pendingPurchase = null;
    function openLoginModal(options = {}) {
        const old = document.getElementById('loginFloatRoot');
        if (old)
            old.remove();
        const forceBuyer = !!options.forceBuyer;
        pendingPurchase = options.pendingAction || null;
        let authMode = 'login';
        const root = document.createElement('div');
        root.className = 'overlay login-overlay';
        root.id = 'loginFloatRoot';
        root.innerHTML = `<section class="modal login-float-modal" role="dialog" aria-modal="true" aria-labelledby="loginFloatTitle">
  <div class="login-modal-visual">
    <span class="login-visual-mark">🌾</span><small>DIRECT FARM MARKET</small><strong>Lebih dekat dengan petani lokal.</strong>
    <p>
      Temukan hasil panen dan atur pengambilan secara langsung.
    </p>
    <div class="login-visual-tags">
      <span>Petani lokal</span><span>Harga transparan</span>
    </div>
  </div>
  <div class="login-modal-form">
    <button type="button" class="close-btn login-modal-close" aria-label="Tutup jendela login">×</button><span class="section-kicker">AKUN LUMBUNG TANI</span>
    <h2 id="loginFloatTitle">
      Masuk ke akunmu
    </h2>
    <p class="login-modal-desc" data-auth-description>
      ${esc(options.reason || 'Pilih jenis akun dan masukkan detail login untuk melanjutkan.')}
    </p>
    ${forceBuyer ? '' : '<div class="role-switch login-role-switch"><button type="button" class="active" data-role-choice="buyer" aria-pressed="true">♙ Pembeli</button><button type="button" data-role-choice="seller" aria-pressed="false">♙ Penjual</button></div>'}
    <form id="loginFloatForm">
      <input type="hidden" name="role" value="buyer">
      <div class="field">
        <label for="loginFloatUsername">Nama pengguna</label><input id="loginFloatUsername" name="username" placeholder="Masukkan nama pengguna" autocomplete="username" required maxlength="60">
      </div>
      <div class="field">
        <label for="loginFloatPassword">Password demo</label><input id="loginFloatPassword" name="password" type="password" placeholder="Minimal 4 karakter" autocomplete="current-password" minlength="4" required>
      </div>
      <div class="field signup-photo-field" data-signup-photo hidden>
        <label>Foto profil (opsional)</label>
        <div class="signup-photo-row">
          <div class="signup-photo-preview" data-signup-photo-preview>
            ♙
          </div>
          <div class="signup-photo-copy">
            <label class="file-pick-button" for="signupPhotoInput">Pilih foto</label><input class="visually-hidden-file" id="signupPhotoInput" name="profilePhoto" type="file" accept="image/jpeg,image/png,image/webp"><small>JPG, PNG, WebP · maks. 6 MB</small>
          </div>
        </div>
      </div>
      <button class="btn btn-primary login-submit" type="submit">Masuk ↗</button>
    </form>
    <p class="auth-switch-note">
      <span data-auth-switch-copy>Belum punya akun?</span> <button type="button" data-auth-toggle>Daftar sekarang</button>
    </p>
    <p class="login-demo-note">
      Prototype demo: password tidak disimpan dan akun tersimpan hanya di browser ini. Login produksi harus diverifikasi oleh backend.
    </p>
  </div>
</section>`;
        document.body.append(root);
        const close = () => { pendingPurchase = null; root.classList.add('closing'); setTimeout(() => root.remove(), 130); };
        root.querySelector('.login-modal-close').addEventListener('click', close);
        root.addEventListener('click', e => {
            if (e.target === root)
                close();
        });
        root.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                e.preventDefault();
                close();
                return;
            }
            if (e.key === 'Tab') {
                const focusable = [...root.querySelectorAll('button:not([disabled]),input:not([disabled]),a[href]')].filter(x => x.offsetParent !== null);
                if (!focusable.length)
                    return;
                const first = focusable[0], last = focusable[focusable.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                }
                else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });
        const setRole = role => { root.querySelector('input[name="role"]').value = role; root.querySelectorAll('[data-role-choice]').forEach(b => { b.classList.toggle('active', b.dataset.roleChoice === role); b.setAttribute('aria-pressed', String(b.dataset.roleChoice === role)); }); };
        root.querySelectorAll('[data-role-choice]').forEach(b => b.addEventListener('click', () => setRole(b.dataset.roleChoice)));
        const setAuthMode = next => {
            authMode = next;
            const signup = authMode === 'signup';
            root.querySelector('#loginFloatTitle').textContent = signup ? 'Buat akun baru' : 'Masuk ke akunmu';
            root.querySelector('[data-auth-switch-copy]').textContent = signup ? 'Sudah punya akun?' : 'Belum punya akun?';
            root.querySelector('[data-auth-toggle]').textContent = signup ? 'Masuk di sini' : 'Daftar sekarang';
            root.querySelector('[data-signup-photo]').hidden = !signup;
            const roleSwitch = root.querySelector('.login-role-switch');
            if (roleSwitch) roleSwitch.hidden = !signup;
            root.querySelector('.login-submit').textContent = (signup ? 'Buat akun' : 'Masuk') + (forceBuyer ? ' sebagai pembeli' : '') + ' ↗';
            root.querySelector('#loginFloatPassword').autocomplete = signup ? 'new-password' : 'current-password';
            root.querySelector('[data-auth-description]').textContent = signup ? 'Daftarkan akun demo dan tambahkan foto profil sekarang.' : (options.reason || 'Pilih jenis akun dan masukkan detail login untuk melanjutkan.');
        };
        root.querySelector('[data-auth-toggle]').addEventListener('click', () => setAuthMode(authMode === 'login' ? 'signup' : 'login'));
        const photoInput = root.querySelector('#signupPhotoInput');
        photoInput.addEventListener('change', () => {
            const file = photoInput.files?.[0];
            const preview = root.querySelector('[data-signup-photo-preview]');
            if (!file) {
                preview.textContent = '♙';
                return;
            }
            if (!/^image\/(jpeg|png|webp)$/i.test(file.type)) {
                showToast('Gunakan foto JPG, PNG, atau WebP.');
                photoInput.value = '';
                return;
            }
            if (file.size > 6 * 1024 * 1024) {
                showToast('Ukuran foto maksimal 6 MB.');
                photoInput.value = '';
                return;
            }
            const url = URL.createObjectURL(file);
            preview.innerHTML = `<img src="${url}" alt="Pratinjau foto profil">`;
        });
        root.querySelector('#loginFloatForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const form = e.currentTarget, fd = new FormData(form);
            const name = String(fd.get('username') || '').trim();
            let role = forceBuyer ? 'buyer' : String(fd.get('role') || 'buyer');
            const password = String(fd.get('password') || '');
            const submit = root.querySelector('.login-submit');
            if (!name || password.length < 4) {
                showToast('Isi nama dan password minimal 4 karakter');
                return;
            }
            submit.disabled = true;
            submit.textContent = authMode === 'signup' ? 'Membuat akun...' : 'Memproses...';
            try {
                let photo = '';
                if (authMode === 'signup') {
                    if (demoAccounts().some(account => String(account.name || '').toLowerCase() === name.toLowerCase())) {
                        throw new Error('Nama pengguna tersebut sudah terdaftar di browser ini.');
                    }
                    photo = await compressProfilePhoto(photoInput.files?.[0]);
                    saveDemoAccount({ name, role, photo, createdAt: Date.now() });
                    if (role === 'buyer')
                        write('ltd-profile', { ...profile(), name, photo });
                }
                else {
                    const saved = demoAccounts().find(account => String(account.name || '').toLowerCase() === name.toLowerCase());
                    if (!saved)
                        throw new Error('Akun belum terdaftar. Silakan daftar terlebih dahulu.');
                    role = saved.role;
                    if (forceBuyer && role !== 'buyer') {
                        throw new Error('Fitur ini hanya dapat digunakan oleh akun pembeli.');
                    }
                    photo = saved.photo || '';
                }
                const wasLoginPage = !!options.fromLoginPage;
                saveCurrentUser({ name, role, photo, loginAt: Date.now() });
                root.classList.add('closing');
                setTimeout(() => root.remove(), 130);
                updateHeader();
                showToast(`${authMode === 'signup' ? 'Akun demo berhasil dibuat' : 'Berhasil masuk'} sebagai ${role === 'buyer' ? 'pembeli' : 'penjual'}`);
                const action = pendingPurchase;
                pendingPurchase = null;
                if (action && role === 'buyer') {
                    const ok = addToCart(action.id, action.qty || 1, action.pickupDate || '', action.pickupTime || '');
                    if (ok && action.buyNow)
                        setTimeout(() => location.href = 'cart.html', 350);
                }
                else if (wasLoginPage) {
                    setTimeout(() => location.href = role === 'seller' ? 'seller/dashboard.html' : 'profile.html', 250);
                }
                else if (options.redirectTo) {
                    setTimeout(() => location.href = options.redirectTo, 250);
                }
                else if (options.redirectAfterRole === 'account') {
                    setTimeout(() => location.href = role === 'seller' ? 'seller/dashboard.html' : 'profile.html', 250);
                }
                else if (currentPage === 'cart' && role === 'buyer') {
                    renderCurrent();
                }
                else if (role === 'seller') {
                    setTimeout(() => location.href = currentPage.startsWith('seller') ? 'dashboard.html' : 'seller/dashboard.html', 250);
                }
            }
            catch (error) {
                showToast(error.message || 'Akun tidak dapat diproses.');
                submit.disabled = false;
                setAuthMode(authMode);
            }
        });
        setRole(forceBuyer ? 'buyer' : 'buyer');
        setAuthMode('login');
        setTimeout(() => root.querySelector('input[name="username"]')?.focus(), 50);
    }
    function canPickupOn(dateValue, p) {
        if (!dateValue)
            return false;
        const day = new Date(dateValue + 'T12:00:00').getDay();
        return farmerOf(p).dayIndexes.includes(day);
    }
    function goToPage(url) {
        if (reduceMotion) {
            location.href = url;
            return;
        }
        document.body.classList.add('page-leave');
        setTimeout(() => location.href = url, 210);
    }
    function renderCatalogTransition() {
        const update = () => renderCurrent();
        if (!reduceMotion && typeof document.startViewTransition === 'function') {
            try {
                document.startViewTransition(update);
                return;
            }
            catch (error) { /* use the CSS fallback below */ }
        }
        update();
        const results = document.querySelector('[data-catalog-results]');
        if (results && !reduceMotion) {
            results.classList.remove('catalog-results-enter');
            void results.offsetWidth;
            results.classList.add('catalog-results-enter');
        }
    }
    function navigateCatalog(url, replace = false) {
        const next = new URL(url, location.href);
        if (next.origin !== location.origin || !next.pathname.endsWith('/catalog.html') && !next.pathname.endsWith('catalog.html')) {
            goToPage(next.href);
            return;
        }
        const changeUrl = () => {
            try {
                history[replace ? 'replaceState' : 'pushState']({ ltdCatalog: true }, '', next.href);
            }
            catch (error) {
                location.href = next.href;
                return;
            }
            renderCurrent();
        };
        if (!reduceMotion && typeof document.startViewTransition === 'function') {
            try {
                document.startViewTransition(changeUrl);
                return;
            }
            catch (error) { /* gracefully fall back */ }
        }
        changeUrl();
        const results = document.querySelector('[data-catalog-results]');
        if (results && !reduceMotion) {
            results.classList.remove('catalog-results-enter');
            void results.offsetWidth;
            results.classList.add('catalog-results-enter');
        }
    }
    function bindFarmerRatingControls(root = document) {
        const form = root.querySelector?.('#farmerRatingForm');
        if (form && !form.dataset.bound) {
            form.dataset.bound = '1';
            form.addEventListener('submit', e => {
                e.preventDefault();
                e.stopPropagation();
                if (!isBuyer()) {
                    openLoginModal({ forceBuyer: true, reason: 'Masuk sebagai pembeli untuk memberikan rating kepada petani ini.' });
                    return;
                }
                const fd = new FormData(form), user = getDemoUser(), farmer = form.dataset.farmerName;
                const rating = Math.min(5, Math.max(1, Number(fd.get('rating') || 0)));
                const comment = String(fd.get('comment') || '').trim();
                if (!rating) {
                    showToast('Pilih rating dari 1 sampai 5 bintang.');
                    return;
                }
                const rows = farmerReviews(), key = accountKey(user.name, 'buyer');
                const index = rows.findIndex(row => String(row.farmer).toLowerCase() === String(farmer).toLowerCase() && accountKey(row.buyer, 'buyer') === key);
                const isUpdate = index >= 0;
                const review = { farmer, buyer: user.name, rating, comment, date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }), createdAt: Date.now() };
                if (isUpdate)
                    rows[index] = { ...rows[index], ...review };
                else
                    rows.unshift(review);
                try {
                    write('ltd-farmer-ratings', rows);
                }
                catch (error) {
                    showToast('Ulasan belum dapat disimpan. Ruang penyimpanan browser mungkin penuh.');
                    return;
                }
                // Ganti hanya kartu rating, bukan seluruh halaman detail. Ini menjaga posisi scroll,
                // gambar, jadwal pengambilan, dan elemen interaktif lain tetap seperti semula.
                const savedScrollX = window.scrollX, savedScrollY = window.scrollY;
                sessionStorage.setItem('ltd-new-review-id', String(review.createdAt));
                const oldCard = form.closest('.farmer-rating-card');
                if (oldCard) {
                    const product = productById(getParam('id') || 1);
                    const stats = farmerRatingStats(farmer);
                    const myReview = stats.rows.find(row => accountKey(row.buyer, 'buyer') === key) || null;
                    const shell = document.createElement('div');
                    shell.innerHTML = farmerRatingPanel(product, stats, user, myReview).trim();
                    const newCard = shell.firstElementChild;
                    if (newCard) {
                        oldCard.replaceWith(newCard);
                        bindFarmerRatingControls(newCard);
                        requestAnimationFrame(() => window.scrollTo(savedScrollX, savedScrollY));
                    }
                    const detailRating = document.querySelector('.detail-rating');
                    if (detailRating)
                        detailRating.innerHTML = `★ ${stats.count ? stats.average.toFixed(1) : '—'} / 5 <span>(${stats.count} penilaian pembeli)</span>`;
                }
                showToast(isUpdate ? 'Ulasan berhasil diperbarui!' : 'Ulasan berhasil masuk!', 'success', 'review');
            });
        }
        root.querySelectorAll?.('[data-rating-star]').forEach(button => {
            if (button.dataset.bound)
                return;
            button.dataset.bound = '1';
            button.addEventListener('click', () => {
                const value = Number(button.dataset.ratingStar);
                const field = root.querySelector('#farmerRatingValue');
                if (field)
                    field.value = value;
                root.querySelectorAll('[data-rating-star]').forEach(star => {
                    const active = Number(star.dataset.ratingStar) <= value;
                    star.classList.toggle('active', active);
                    star.setAttribute('aria-pressed', String(Number(star.dataset.ratingStar) === value));
                });
            });
        });
    }
    function bind() {
        updateHeader();
        document.querySelectorAll('[data-photo-input]').forEach(input => input.addEventListener('change', () => {
            const file = input.files?.[0];
            if (!file)
                return;
            if (!/^image\/(jpeg|png|webp)$/i.test(file.type)) {
                showToast('Gunakan foto JPG, PNG, atau WebP.');
                input.value = '';
                return;
            }
            if (file.size > 6 * 1024 * 1024) {
                showToast('Ukuran foto maksimal 6 MB.');
                input.value = '';
                return;
            }
            const preview = input.closest('.profile-photo-editor')?.querySelector('.profile-photo-preview') || input.closest('.seller-account-panel')?.querySelector('.seller-account-photo') || input.closest('.signup-photo-field')?.querySelector('.signup-photo-preview');
            if (!preview)
                return;
            const url = URL.createObjectURL(file);
            preview.innerHTML = `<img src="${url}" alt="Pratinjau foto profil" data-photo-preview>`;
        }));
        document.querySelectorAll('[data-product-cover-input]').forEach(input => input.addEventListener('change', () => {
            const file = input.files?.[0], preview = document.querySelector('[data-product-cover-preview]');
            if (!file || !preview)
                return;
            if (!/^image\/(jpeg|png|webp)$/i.test(file.type)) {
                showToast('Gunakan foto JPG, PNG, atau WebP.');
                input.value = '';
                return;
            }
            if (file.size > 6 * 1024 * 1024) {
                showToast('Ukuran foto maksimal 6 MB.');
                input.value = '';
                return;
            }
            const url = URL.createObjectURL(file);
            preview.innerHTML = `<img src="${url}" alt="Pratinjau foto cover produk">`;
        }));
        document.querySelectorAll('[data-product-gallery-input]').forEach(input => input.addEventListener('change', () => {
            const files = Array.from(input.files || []), preview = document.querySelector('[data-product-gallery-preview]');
            if (!preview)
                return;
            const savedCount = preview.querySelectorAll('[data-saved-gallery]').length;
            if (files.length + savedCount > 4) {
                showToast('Maksimal 4 foto pendukung untuk setiap produk.');
                input.value = '';
                return;
            }
            const invalid = files.find(file => !/^image\/(jpeg|png|webp)$/i.test(file.type) || file.size > 6 * 1024 * 1024);
            if (invalid) {
                showToast(!/^image\/(jpeg|png|webp)$/i.test(invalid.type) ? 'Gunakan foto JPG, PNG, atau WebP.' : 'Ukuran setiap foto maksimal 6 MB.');
                input.value = '';
                return;
            }
            const saved = [...preview.querySelectorAll('[data-saved-gallery]')].map(item => item.outerHTML);
            const selected = files.map((file, index) => { const url = URL.createObjectURL(file); return `<div class="product-gallery-preview-item product-gallery-new-item"><img src="${url}" alt="Pratinjau foto pendukung ${index + 1}"><span>Foto baru ${index + 1}</span></div>`; });
            preview.innerHTML = [...saved, ...selected].join('') || '<p class="product-gallery-empty">Belum ada foto pendukung.</p>';
        }));
        const sellerCategory = document.getElementById('sellerProductCategory');
        if (sellerCategory && !sellerCategory.options.length) {
            sellerCategory.innerHTML = '<option value="">Belum ada kategori tersedia</option>';
            sellerCategory.disabled = true;
        }
        const fallbacks = [
            [img.chili, asset('cabai-figma.jpg')], [img.rice, asset('padi-figma.jpg')],
            [img.onion, asset('bawang-figma.jpg')], [img.grains, asset('padi-figma.jpg')], [img.farmer, asset('panen-farmer.jpg')],
            [img.sacks, asset('panen-karung.jpg')], [img.field, asset('sawah.jpg')],
            [img.profiles.bambang, asset('petani-bambang.jpg')], [img.profiles.joto, asset('petani-joto.jpg')],
            [img.profiles.siti, asset('petani-bambang.jpg')], [img.profiles.suparno, asset('petani-joto.jpg')],
            [img.profiles.darto, asset('petani-bambang.jpg')]
        ];
        document.querySelectorAll('img').forEach(image => {
            const backup = fallbacks.find(([remote]) => image.src === remote)?.[1];
            if (backup && !image.dataset.fallbackBound) {
                image.dataset.fallbackBound = '1';
                image.addEventListener('error', () => {
                    if (image.src !== backup)
                        image.src = backup;
                }, { once: true });
            }
        });
        const search = document.querySelector('[data-search-form]');
        if (search && !search.dataset.bound) {
            search.dataset.bound = '1';
            search.addEventListener('submit', e => { e.preventDefault(); const q = search.querySelector('input')?.value.trim() || ''; location.href = `${currentPage.startsWith('seller') ? '../' : ''}catalog.html?q=${encodeURIComponent(q)}`; });
        }
        const accountLink = document.querySelector('[data-account-link]');
        if (accountLink && !accountLink.dataset.bound) {
            accountLink.dataset.bound = '1';
            accountLink.addEventListener('click', () => {
                const u = getDemoUser();
                if (u) {
                    location.href = currentPage.startsWith('seller') ? (u.role === 'seller' ? 'dashboard.html' : '../profile.html') : (u.role === 'seller' ? 'seller/dashboard.html' : 'profile.html');
                }
                else
                    openLoginModal({ reason: 'Masuk untuk menyimpan profil dan mengelola aktivitasmu.', redirectAfterRole: 'account' });
            });
        }
        const cartLink = document.querySelector('[data-cart-link]');
        if (cartLink && !cartLink.dataset.bound) {
            cartLink.dataset.bound = '1';
            cartLink.addEventListener('click', e => {
                if (isSeller()) {
                    e.preventDefault();
                    goToPage(currentPage.startsWith('seller') ? 'products.html' : 'seller/products.html');
                    return;
                }
                e.preventDefault();
                const target = currentPage.startsWith('seller') ? '../cart.html' : 'cart.html';
                if (!isBuyer()) {
                    openLoginModal({ forceBuyer: true, reason: 'Masuk sebagai pembeli untuk membuka keranjang belanja.', redirectTo: target });
                    return;
                }
                goToPage(target);
            });
        }
        document.getElementById('cartLogin')?.addEventListener('click', () => openLoginModal({ forceBuyer: true, reason: 'Masuk sebagai pembeli untuk membuka keranjang.' }));
        document.getElementById('loginPageOpen')?.addEventListener('click', () => openLoginModal({ fromLoginPage: true }));
        if (currentPage === 'login' && !document.getElementById('loginFloatRoot'))
            openLoginModal({ fromLoginPage: true });
        document.querySelectorAll('[data-logout]').forEach(x => x.addEventListener('click', e => { e.preventDefault(); sessionStorage.removeItem('ltd-demo-user'); location.href = currentPage.startsWith('seller') ? '../index.html' : 'index.html'; }));
        document.querySelectorAll('[data-add]').forEach(x => x.addEventListener('click', e => {
            e.stopPropagation();
            if (isSeller()) {
                location.href = `${currentPage.startsWith('seller') ? '' : 'seller/'}products.html?edit=${x.dataset.add}`;
                return;
            }
            addToCart(x.dataset.add);
        }));
        document.querySelectorAll('[data-seller-edit]').forEach(x => x.addEventListener('click', e => { e.stopPropagation(); location.href = `${currentPage.startsWith('seller') ? '' : 'seller/'}products.html?edit=${x.dataset.sellerEdit}`; }));
        document.querySelectorAll('[data-detail]').forEach(x => x.addEventListener('click', e => { e.stopPropagation(); goToPage(`product.html?id=${x.dataset.detail}`); }));
        document.querySelectorAll('[data-open-product]').forEach(x => x.addEventListener('click', e => {
            if (e.target.closest('button'))
                return;
            goToPage(`product.html?id=${x.dataset.openProduct}`);
        }));
        const sortToggle = document.getElementById('sortToggle');
        sortToggle?.addEventListener('click', () => document.getElementById('sortPop')?.classList.toggle('open'));
        document.querySelectorAll('[data-catalog-category]').forEach(link => link.addEventListener('click', e => {
            e.preventDefault();
            const params = new URLSearchParams(location.search);
            params.set('category', link.dataset.catalogCategory);
            navigateCatalog(`catalog.html?${params.toString()}`);
        }));
        document.querySelector('[data-catalog-reset]')?.addEventListener('click', e => { e.preventDefault(); navigateCatalog('catalog.html'); });
        document.querySelectorAll('[data-sort]').forEach(x => x.addEventListener('click', () => { const params = new URLSearchParams(location.search); params.set('sort', x.dataset.sort); navigateCatalog(`catalog.html?${params.toString()}`); }));
        let qty = 1;
        const qtyOut = document.getElementById('detailQty');
        document.getElementById('qtyMinus')?.addEventListener('click', () => { qty = Math.max(1, qty - 1); qtyOut.textContent = qty; });
        document.getElementById('qtyPlus')?.addEventListener('click', () => { qty = Math.min(Number(productById(getParam('id') || 1).stock), qty + 1); qtyOut.textContent = qty; });
        document.querySelectorAll('[data-gallery-image]').forEach(button => button.addEventListener('click', () => {
            const main = document.querySelector('[data-detail-main]');
            const source = button.dataset.galleryImage;
            if (!main || !source)
                return;
            main.src = source;
            main.alt = button.querySelector('img')?.alt || main.alt;
            document.querySelectorAll('[data-gallery-image]').forEach(item => {
                const active = item === button;
                item.classList.toggle('active', active);
                item.setAttribute('aria-pressed', String(active));
            });
        }));
        const getPickup = () => ({ date: document.getElementById('detailPickupDate')?.value || '', time: document.getElementById('detailPickupTime')?.value || '' });
        const purchaseDetail = buyNow => {
            const id = Number(getParam('id') || 1), p = products().find(item => Number(item.id) === id), pick = getPickup();
            if (!p) {
                showToast('Produk tidak ditemukan atau sudah tidak tersedia.');
                return;
            }
            const f = farmerOf(p);
            if (!pick.date || !pick.time) {
                showToast('Pilih tanggal dan jam pengambilan terlebih dahulu.');
                document.getElementById(!pick.date ? 'detailPickupDate' : 'detailPickupTime')?.focus();
                return;
            }
            if (!canPickupOn(pick.date, p)) {
                showToast(`Petani menerima pengambilan: ${f.days}. Pilih tanggal lain.`);
                document.getElementById('detailPickupDate')?.focus();
                return;
            }
            if (!isBuyer()) {
                openLoginModal({ forceBuyer: true, reason: 'Masuk sebagai pembeli untuk membeli produk ini.', pendingAction: { id, qty, pickupDate: pick.date, pickupTime: pick.time, buyNow } });
                return;
            }
            const ok = addToCart(id, qty, pick.date, pick.time);
            if (ok && buyNow)
                goToPage('cart.html');
        };
        document.getElementById('detailAdd')?.addEventListener('click', () => {
            if (isSeller()) {
                location.href = `seller/products.html?edit=${getParam('id')}`;
                return;
            }
            purchaseDetail(false);
        });
        document.getElementById('detailBuy')?.addEventListener('click', () => purchaseDetail(true));
        document.querySelectorAll('[data-cart-delta]').forEach(button => button.addEventListener('click', () => {
            const rows = cart();
            const row = rows.find(item => Number(item.id) === Number(button.dataset.cartId));
            const product = products().find(item => Number(item.id) === Number(button.dataset.cartId));
            if (!row || !product)
                return;
            const delta = Number(button.dataset.cartDelta);
            row.qty = Math.max(0, Math.min(Number(product.stock) || 0, row.qty + delta));
            saveCart(rows);
            renderCurrent();
        }));
        document.querySelectorAll('[data-cart-remove]').forEach(button => button.addEventListener('click', () => { const id = Number(button.dataset.cartRemove); saveCart(cart().filter(item => Number(item.id) !== id)); renderCurrent(); showToast('Produk dihapus dari keranjang.', 'success'); }));
        document.querySelectorAll('[data-order-status]').forEach(select => select.addEventListener('change', () => {
            const code = select.dataset.orderCode, productId = Number(select.dataset.productId), nextStatus = select.value, orders = read('ltd-orders', []), user = getDemoUser();
            const order = orders.find(item => item.code === code);
            if (!order || !Array.isArray(order.items)) {
                showToast('Pesanan ini tidak dapat diperbarui.');
                return;
            }
            const target = order.items.find(item => item && typeof item === 'object' && Number(item.productId) === productId && String(item.farmerOwner || item.owner || item.farmer || '').toLowerCase() === String(user?.name || '').toLowerCase());
            if (!target) {
                showToast('Pesanan tidak ditemukan pada toko ini.');
                return;
            }
            target.status = nextStatus;
            write('ltd-orders', orders);
            showToast('Status pesanan berhasil diperbarui.', 'success');
            renderCurrent();
        }));
        document.getElementById('checkoutBtn')?.addEventListener('click', () => {
            if (!isBuyer()) {
                openLoginModal({ forceBuyer: true, reason: 'Masuk sebagai pembeli untuk mengirim pesanan.' });
                return;
            }
            const rows = cart();
            if (!rows.length) {
                showToast('Keranjang masih kosong.');
                return;
            }
            const missing = rows.find(x => { const p = products().find(item => Number(item.id) === Number(x.id)); return !p || !x.pickupDate || !x.pickupTime || !canPickupOn(x.pickupDate, p); });
            if (missing) {
                showToast('Lengkapi jadwal pengambilan untuk setiap produk.');
                goToPage(`product.html?id=${missing.id}`);
                return;
            }
            const buyerUser = getDemoUser(), buyerProfile = profile(), catalog = products();
            const orderItems = rows.map(row => {
                const product = catalog.find(item => Number(item.id) === Number(row.id));
                const pickupDateLabel = new Date(row.pickupDate + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
                return { productId: Number(product.id), product: product.name, farmer: product.seller, farmerOwner: product.owner || product.seller, owner: product.owner || product.seller, qty: row.qty, price: Number(product.price), subtotal: Number(product.price) * row.qty, location: farmerOf(product).location, pickupDate: row.pickupDate, pickupDateLabel, pickupTime: row.pickupTime, status: 'pending' };
            });
            const total = orderItems.reduce((sum, item) => sum + item.subtotal, 0), count = orderItems.reduce((sum, item) => sum + item.qty, 0);
            const orders = read('ltd-orders', []);
            orders.unshift({ code: 'LTD-' + Date.now().toString().slice(-6), date: new Date().toLocaleDateString('id-ID'), createdAt: Date.now(), buyer: { name: buyerUser?.name || buyerProfile.name || 'Pembeli', phone: buyerProfile.phone || '', location: buyerProfile.location || '' }, buyerName: buyerUser?.name || buyerProfile.name || 'Pembeli', buyerPhone: buyerProfile.phone || '', items: orderItems, totalItems: count, total, status: 'pending', pickups: orderItems.map(item => ({ product: item.product, farmer: item.farmer, location: item.location, date: item.pickupDateLabel, time: item.pickupTime })) });
            write('ltd-orders', orders);
            saveCart([]);
            showToast('Permintaan pesanan berhasil dibuat (demo)');
            setTimeout(() => location.href = 'orders.html', 500);
        });
        bindFarmerRatingControls(document);
        document.getElementById('profileForm')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const form = e.currentTarget, fd = new FormData(form), old = profile(), interests = fd.getAll('interests'), submit = form.querySelector('button[type="submit"]');
            submit.disabled = true;
            try {
                const file = fd.get('profilePhoto'), photo = file?.size ? await compressProfilePhoto(file) : old.photo || '';
                const name = String(fd.get('name') || '').trim();
                write('ltd-profile', { ...old, name, phone: fd.get('phone'), location: fd.get('location'), description: fd.get('description'), interests, photo });
                const user = getDemoUser();
                if (user)
                    saveCurrentUser({ ...user, name, photo });
            }
            catch (error) {
                showToast(error.message || 'Profil belum berhasil disimpan.');
                submit.disabled = false;
                return;
            }
            // Penyimpanan sudah berhasil. Kegagalan render tidak boleh mengubah pesan sukses menjadi error simpan.
            showToast('Profil berhasil disimpan!', 'success', 'profile');
            try {
                renderCurrent();
            }
            catch (error) {
                console.error('Profil tersimpan, tetapi tampilan perlu dimuat ulang:', error);
            }
        });
        document.getElementById('sellerProfileForm')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const form = e.currentTarget, fd = new FormData(form), user = getDemoUser(), oldName = user?.name || '', name = String(fd.get('displayName') || '').trim(), file = fd.get('profilePhoto'), submit = form.querySelector('button[type="submit"]');
            if (!name) {
                showToast('Nama penjual wajib diisi.');
                return;
            }
            submit.disabled = true;
            try {
                const photo = file?.size ? await compressProfilePhoto(file) : accountPhoto(user);
                saveCurrentUser({ ...user, name, photo });
                if (oldName !== name) {
                    const rows = products().map(item => item.owner === oldName || item.seller === oldName ? { ...item, owner: item.owner === oldName ? name : item.owner, seller: item.seller === oldName ? name : item.seller } : item);
                    saveProducts(rows);
                    const orders = read('ltd-orders', []).map(order => ({ ...order, items: Array.isArray(order.items) ? order.items.map(item => item && typeof item === 'object' ? { ...item, farmerOwner: item.farmerOwner === oldName ? name : item.farmerOwner, owner: item.owner === oldName ? name : item.owner, farmer: item.farmer === oldName ? name : item.farmer } : item) : order.items, pickups: Array.isArray(order.pickups) ? order.pickups.map(item => ({ ...item, farmer: item.farmer === oldName ? name : item.farmer })) : order.pickups }));
                    write('ltd-orders', orders);
                }
            }
            catch (error) {
                showToast(error.message || 'Profil belum berhasil disimpan.');
                submit.disabled = false;
                return;
            }
            showToast('Profil berhasil disimpan!', 'success', 'profile');
            try {
                renderCurrent();
            }
            catch (error) {
                console.error('Profil penjual tersimpan, tetapi tampilan perlu dimuat ulang:', error);
            }
        });
        document.getElementById('sellerProductForm')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const form = e.currentTarget, fd = new FormData(form), user = getDemoUser(), name = String(fd.get('name') || '').trim(), category = String(fd.get('category') || '').trim();
            const id = Number(fd.get('productId') || 0), all = products(), existing = all.find(p => Number(p.id) === id && (p.owner === user?.name || p.seller === user?.name));
            if (!name || !category) {
                showToast('Nama produk dan kategori wajib diisi.');
                return;
            }
            if (!availableCategories().includes(category) && category !== existing?.category) {
                showToast('Kategori ini tidak lagi tersedia. Pilih kategori dari daftar admin.');
                return;
            }
            const submit = form.querySelector('button[type="submit"]');
            submit.disabled = true;
            submit.textContent = existing ? 'Menyimpan...' : 'Menerbitkan...';
            try {
                const coverFile = fd.get('productCover'), supportFiles = fd.getAll('productGallery').filter(file => file && file.size);
                if (!existing && !coverFile?.size) {
                    showToast('Tambahkan foto cover utama sebelum menerbitkan produk.');
                    submit.disabled = false;
                    submit.textContent = 'Terbitkan produk';
                    return;
                }
                const previousSupport = (existing?.gallery || []).filter(photo => photo && photo !== existing?.image);
                if (supportFiles.length + previousSupport.length > 4) {
                    showToast('Maksimal 4 foto pendukung untuk setiap produk.');
                    submit.disabled = false;
                    submit.textContent = existing ? 'Simpan perubahan' : 'Terbitkan produk';
                    return;
                }
                const image = coverFile?.size ? await compressProductPhoto(coverFile) : (existing?.image || defaultProductImage(category));
                const uploadedSupport = await Promise.all(supportFiles.map(compressProductPhoto));
                const gallery = [...new Set([...previousSupport, ...uploadedSupport].filter(photo => photo && photo !== image))].slice(0, 4);
                const product = { ...(existing || {}), id: existing ? id : Math.max(0, ...all.map(p => Number(p.id) || 0)) + 1, name, category, price: Number(fd.get('price')), stock: Number(fd.get('stock')), location: String(fd.get('location') || ''), seller: user?.name || 'Penjual demo', owner: user?.name || 'Penjual demo', unit: 'kg', rating: existing?.rating || 5, harvest: String(fd.get('stock')) + ' kg', image, avatar: accountPhoto(user), description: String(fd.get('description') || 'Hasil panen petani lokal.'), badge: existing?.badge || 'Produk baru', customImage: Boolean(coverFile?.size || existing?.customImage), gallery };
                const next = existing ? all.map(item => Number(item.id) === id ? product : item) : [product, ...all];
                saveProducts(next);
                queueToast(existing ? 'Komoditas berhasil diperbarui!' : 'Produk berhasil ditambahkan!', 'success', 'product');
                location.href = 'dashboard.html';
            }
            catch (error) {
                showToast(error.message || 'Foto komoditas gagal disimpan.');
                submit.disabled = false;
                submit.textContent = existing ? 'Simpan perubahan' : 'Terbitkan produk';
            }
        });
        document.querySelectorAll('[data-seller-delete]').forEach(x => x.addEventListener('click', () => { const u = getDemoUser(); const all = products().filter(p => !(Number(p.id) === Number(x.dataset.sellerDelete) && (p.owner === u?.name || p.seller === u?.name))); saveProducts(all); renderCurrent(); showToast('Komoditas berhasil dihapus.', 'success'); }));

    }
    // Navigasi lintas halaman memakai fade singkat tanpa blur agar klik profil petani tetap ringan.
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion) {
        document.addEventListener('click', e => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
                return;
            const a = e.target.closest('a[href]');
            if (!a || a.target === '_blank' || a.hasAttribute('download'))
                return;
            if (a.hasAttribute('data-cart-link'))
                return;
            const next = new URL(a.href, location.href);
            if (next.origin !== location.origin || !next.pathname.endsWith('.html') || next.pathname === location.pathname + location.search)
                return;
            e.preventDefault();
            goToPage(next.href);
        });
    }
    function renderCurrent() {
        if (!pageRoot)
            return;
        const renderers = { home, catalog, detail, profile: profilePage, cart: cartPage, orders: ordersPage, login: loginPage, 'seller-dashboard': sellerDashboard, 'seller-products': sellerProducts, 'seller-orders': sellerOrdersPage };
        pageRoot.innerHTML = (renderers[currentPage] || home)();
        bind();
    }
    window.addEventListener('popstate', () => {
        if (currentPage === 'catalog')
            renderCatalogTransition();
    });
    if (currentPage.startsWith('admin-')) {
        renderAdmin().finally(finishInitialLoader);
    }
    else if (currentPage === 'seller-dashboard' || currentPage === 'seller-products' || currentPage === 'seller-orders') {
        const u = getDemoUser();
        if (!u || u.role !== 'seller') {
            finishInitialLoader();
            location.replace('../login.html');
        }
        else {
            renderCurrent();
            finishInitialLoader();
        }
    }
    else {
        renderCurrent();
        finishInitialLoader();
    }
    consumeQueuedToast();
})();
