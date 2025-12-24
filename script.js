const API_URL = 'http://localhost:3000/api/snippets';
let snippetsData = [];

// Fetch snippets from API
async function fetchSnippets() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        snippetsData = data;
        renderSnippets(snippetsData);

        console.log('Snippets fetched:', data);
    } catch (er) {
        console.log('Error fetching snippets:', er);
        document.getElementById('snippetsContainer').innerHTML = `
            <div class="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg text-center">
                <strong>Gagal konek ke Server!</strong><br>
                Pastikan server Node.js menyala (node server.js).
            </div>
        `;
    }
}

// Function render snippets
function renderSnippets(snippets) {
    const container = document.getElementById('snippetsContainer');

    // Kondisi jika tidak ada data
    if (snippets.length === 0) {
        container.innerHTML = `<div class="text-center py-10 text-gray-400">Tidak ada snippet yang ditemukan.</div>`;
    }

    container.innerHTML = '';

    snippets.forEach(item => {
        // Tentukan warna badge berdasarkan bahasa
        let badgeColor = 'bg-gray-100 text-gray-800';
        if (item.language === 'sql') badgeColor = 'bg-orange-100 text-orange-800 border-orange-200';
        if (item.language === 'bash') badgeColor = 'bg-gray-800 text-white border-gray-600';
        if (item.language === 'javascript') badgeColor = 'bg-yellow-100 text-yellow-800 border-yellow-200';

        const cardHTML = `
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition">
                <div class="p-5">
                    <div class="flex justify-between items-start mb-3">
                        <h3 class="text-lg font-bold text-gray-900">${item.title}</h3>
                        <div class="flex gap-2">
                            <!-- Tombol Edit (Baru) -->
                            <button onclick="openEditModal(${item.id})" class="text-gray-400 hover:text-blue-600 transition">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                            </button>

                             <!-- Tombol Delete (Baru) -->
                            <button onclick="requestDelete(${item.id})" class="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" title="Hapus">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                            </button>
                            <span class="px-2 py-0.5 rounded text-xs font-semibold ${badgeColor} uppercase tracking-wide">${item.language}</span>
                        </div>
                    </div>
                    <p class="text-gray-600 text-sm mb-4">${item.description || 'Tidak ada deskripsi'}</p>
                    
                    <!-- Area Kode -->
                    <div class="relative group">
                        <pre class="bg-slate-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm code-font border border-slate-700"><code>${escapeHtml(item.code_content)}</code></pre>
                        <button onclick="copyToClipboard(this, '${escapeHtml(item.code_content)}')" 
                            class="absolute top-2 right-2 bg-white/10 hover:bg-white/20 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition backdrop-blur-sm">
                            Copy
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += cardHTML;
    });
}

// 3. Logic Tambah Data (POST)
document.getElementById('snippetForm').addEventListener('submit', async (e) => {
    e.preventDefault(); // Cegah refresh halaman
    
    // Cek mode (tambah atau edit)
    const editId = document.getElementById('editId').value;
    const isEditMode = editId !== "";

    // Ambil value dari form
    const newData = {
        title: document.getElementById('title').value,
        language: document.getElementById('language').value,
        code_content: document.getElementById('code_content').value,
        description: document.getElementById('description').value
    };

    const btn = document.getElementById('btnSubmit');
    const originalText = btn.innerText;
    btn.innerText = 'Menyimpan...';
    btn.disabled = true;

    try {
        // Kirim ke Backend
        let response;
        let responseText

        // Cek mode (tambah atau edit)
        if (isEditMode) {
            response = await fetch(`${API_URL}/${editId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newData)
            });
            responseText = 'Update';
        } else {
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newData)
            });
            responseText = 'Simpan';
        }

        // Cek response dari server
        if (response.ok) {
            toggleModal(); // Tutup modal
            document.getElementById('snippetForm').reset(); // Kosongkan form
            fetchSnippets(); // Refresh daftar snippet
            alert(`Data berhasil ${responseText}.`);
        } else {
            alert(`Gagal ${responseText} data. Silakan coba lagi.`);
        }
    } catch (error) {
        console.error(error);
        alert('Error koneksi ke server.');
    } finally {
        btn.innerText = originalText;
        btn.disabled = false;
    }
});

// Logic Delete
function requestDelete(id) {
    deleteTargetId = id;
    toggleModalById('deleteModal');
}

async function confirmDelete() {
    if (!deleteTargetId) return;

    const btnDelete = document.getElementById('btnConfirmDelete');
    const originalText = btnDelete.innerText;
    btnDelete.innerText = 'Menghapus...';

    try {
        const response = await fetch(`${API_URL}/${deleteTargetId}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            closeDeleteModal();
            fetchSnippets();
            alert('Data berhasil dihapus.');
        } else {
            alert('Gagal menghapus data. Silakan coba lagi.');
        }
    } catch (error) {
        alert('Error koneksi ke server.');
    } finally {
        btnDelete.innerText = "Ya, Hapus!";
        deleteTargetId = null;
    }
}

// Logic Pencarian
document.getElementById('searchInput').addEventListener('keyup', function() {
    const keyword = this.value.toLowerCase();

    const filtered = snippetsData.filter(item => {
        return item.title.toLowerCase().includes(keyword) ||
               item.description.toLowerCase().includes(keyword) ||
               item.code_content.toLowerCase().includes(keyword) ||
               item.language.toLowerCase().includes(keyword);
    });
    renderSnippets(filtered);
});

// Helper: Mencegah XSS (keamanan dasar)
function escapeHtml(text) {
    if (!text) return "";
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Function copy to clipboard
function copyToClipboard(btn, text) {
    navigator.clipboard.writeText(text);
    const originalText = btn.innerHTML;
    btn.innerHTML = 'Copied!';
    btn.classList.remove('bg-white/10');
    btn.classList.add('bg-green-600', 'text-white');
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.classList.add('bg-white/10');
        btn.classList.remove('bg-green-600');
    }, 1500);
}

function toggleModalById(modalId) {
    const modal = document.getElementById(modalId);
    const body = document.querySelector('body');

    if (modal) {
        modal.classList.toggle('opacity-0');
        modal.classList.toggle('pointer-events-none');
        body.classList.toggle('modal-active');
    }
}

function toggleModal() {
    toggleModalById('modal-overlay');
}

function closeDeleteModal() {
    toggleModalById('deleteModal');
}

function closeModal() {
    toggleModalById('modal-overlay');
}

function openAddModal() {
    document.getElementById('editId').value = "";
    document.getElementById('modalTitle').innerText = "Tambah Snippet Baru";
    document.getElementById('btnSubmit').innerText = "Simpan";
    toggleModalById('modal-overlay');
}

function openEditModal(id) {
    const snippet = snippetsData.find(item => item.id === id);

    if (!snippet) {
        alert('Snippet tidak ditemukan!');
        return;
    }

    document.getElementById('editId').value = snippet.id;
    document.getElementById('title').value = snippet.title;
    document.getElementById('language').value = snippet.language;
    document.getElementById('code_content').value = snippet.code_content;
    document.getElementById('description').value = snippet.description;

    document.getElementById('modalTitle').innerText = "Edit Snippet";
    document.getElementById('btnSubmit').innerText = "Update";

    toggleModalById('modal-overlay');
}

// Modal Toggle
function toggleModal() {
    const body = document.querySelector('body');
    const modal = document.querySelector('.modal');
    modal.classList.toggle('opacity-0');
    modal.classList.toggle('pointer-events-none');
    body.classList.toggle('modal-active');
}

 // Jalankan saat halaman dibuka
fetchSnippets();