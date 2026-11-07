const API_URL = 'http://localhost:3000/api';

// UI Navigation
function showSection(section) {
    document.getElementById('products-section').style.display = section === 'products' ? 'block' : 'none';
    document.getElementById('clients-section').style.display = section === 'clients' ? 'block' : 'none';
    if(section === 'products') loadProducts();
    if(section === 'clients') loadClients();
}

// Modals
function openModal(id) { document.getElementById(id).style.display = 'block'; }
function closeModal(id) { 
    document.getElementById(id).style.display = 'none'; 
    if(id === 'product-modal') document.getElementById('product-form').reset();
    if(id === 'client-modal') document.getElementById('client-form').reset();
    document.getElementById('prod-id').value = '';
    document.getElementById('cli-id').value = '';
}

// Notifications
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type} show`;
    toast.innerText = message;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// --- PRODUCTS ---
async function loadProducts() {
    const search = document.getElementById('search-product').value;
    try {
        const res = await fetch(`${API_URL}/products?search=${search}`);
        const data = await res.json();
        const tbody = document.getElementById('product-table-body');
        tbody.innerHTML = data.map(p => `
            <tr>
                <td>${p.id}</td>
                <td>${p.name}</td>
                <td>R$ ${p.price}</td>
                <td>${p.quantity}</td>
                <td>${p.category}</td>
                <td>
                    <button class="action-btn edit-btn" onclick="editProduct(${p.id})">Editar</button>
                    <button class="action-btn del-btn" onclick="deleteProduct(${p.id})">Excluir</button>
                </td>
            </tr>
        `).join('');
    } catch(err) { showToast('Erro ao carregar produtos', 'error'); }
}

async function saveProduct(e) {
    e.preventDefault();
    const id = document.getElementById('prod-id').value;
    const product = {
        name: document.getElementById('prod-name').value,
        description: document.getElementById('prod-desc').value,
        price: parseFloat(document.getElementById('prod-price').value),
        quantity: parseInt(document.getElementById('prod-qty').value),
        category: document.getElementById('prod-cat').value
    };
    
    try {
        const method = id ? 'PUT' : 'POST';
        const url = id ? `${API_URL}/products/${id}` : `${API_URL}/products`;
        const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product)
        });
        const data = await res.json();
        if(res.ok) {
            showToast(data.message || 'Operação realizada com sucesso!');
            closeModal('product-modal');
            loadProducts();
        } else throw new Error(data.error);
    } catch (err) { showToast(err.message, 'error'); }
}

async function editProduct(id) {
    try {
        const res = await fetch(`${API_URL}/products/${id}`);
        const product = await res.json();
        document.getElementById('prod-id').value = product.id;
        document.getElementById('prod-name').value = product.name;
        document.getElementById('prod-desc').value = product.description;
        document.getElementById('prod-price').value = product.price;
        document.getElementById('prod-qty').value = product.quantity;
        document.getElementById('prod-cat').value = product.category;
        document.getElementById('product-modal-title').innerText = 'Editar Produto';
        openModal('product-modal');
    } catch(err) { showToast('Erro ao carregar produto', 'error'); }
}

async function deleteProduct(id) {
    if(!confirm('Tem certeza que deseja excluir?')) return;
    try {
        const res = await fetch(`${API_URL}/products/${id}`, { method: 'DELETE' });
        if(res.ok) { showToast('Produto excluído com sucesso!'); loadProducts(); }
        else throw new Error();
    } catch(err) { showToast('Erro ao excluir produto', 'error'); }
}

// --- CLIENTS ---
async function loadClients() {
    const search = document.getElementById('search-client').value;
    try {
        const res = await fetch(`${API_URL}/clients?search=${search}`);
        const data = await res.json();
        const tbody = document.getElementById('client-table-body');
        tbody.innerHTML = data.map(c => `
            <tr>
                <td>${c.id}</td>
                <td>${c.name}</td>
                <td>${c.email}</td>
                <td>${c.phone || '-'}</td>
                <td>${c.birth_date.substring(0,10)}</td>
                <td>
                    <button class="action-btn edit-btn" onclick="editClient(${c.id})">Editar</button>
                    <button class="action-btn del-btn" onclick="deleteClient(${c.id})">Excluir</button>
                </td>
            </tr>
        `).join('');
    } catch(err) { showToast('Erro ao carregar clientes', 'error'); }
}

async function saveClient(e) {
    e.preventDefault();
    const id = document.getElementById('cli-id').value;
    const client = {
        name: document.getElementById('cli-name').value,
        email: document.getElementById('cli-email').value,
        phone: document.getElementById('cli-phone').value,
        birth_date: document.getElementById('cli-birth').value
    };
    
    try {
        const method = id ? 'PUT' : 'POST';
        const url = id ? `${API_URL}/clients/${id}` : `${API_URL}/clients`;
        const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(client)
        });
        const data = await res.json();
        if(res.ok) {
            showToast(data.message || 'Operação realizada com sucesso!');
            closeModal('client-modal');
            loadClients();
        } else throw new Error(data.error);
    } catch (err) { showToast(err.message, 'error'); }
}

async function editClient(id) {
    try {
        const res = await fetch(`${API_URL}/clients/${id}`);
        const client = await res.json();
        document.getElementById('cli-id').value = client.id;
        document.getElementById('cli-name').value = client.name;
        document.getElementById('cli-email').value = client.email;
        document.getElementById('cli-phone').value = client.phone;
        document.getElementById('cli-birth').value = client.birth_date.substring(0,10);
        document.getElementById('client-modal-title').innerText = 'Editar Cliente';
        openModal('client-modal');
    } catch(err) { showToast('Erro ao carregar cliente', 'error'); }
}

async function deleteClient(id) {
    if(!confirm('Tem certeza que deseja excluir?')) return;
    try {
        const res = await fetch(`${API_URL}/clients/${id}`, { method: 'DELETE' });
        if(res.ok) { showToast('Cliente excluído com sucesso!'); loadClients(); }
        else throw new Error();
    } catch(err) { showToast('Erro ao excluir cliente', 'error'); }
}

// Init
window.onload = loadProducts;
