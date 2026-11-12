const form = document.getElementById("formMahasiswa");
const inputNim = document.getElementById("nim");
const inputNama = document.getElementById("nama");
const inputJurusan = document.getElementById("jurusan");
const inputEmail = document.getElementById("email");
const btnSubmit = document.getElementById("btnSubmit");
const btnBatal = document.getElementById("btnBatal");
const tabelBody = document.getElementById("tabelBody");
const inputCari = document.getElementById("inputCari");
const totalCounter = document.getElementById("totalCounter");

let listMahasiswa = [];
const norm = m => ({ ...m, jurusan: m.jurusan ?? m.Jurusan ?? "" });
let idEdit = null;

async function muatData() {
    const res = await fetch("/api/mahasiswa");
    listMahasiswa = (await res.json()).map(norm);
    renderTabel(listMahasiswa);
}

// cari saat mengetik
inputCari.addEventListener("input", () => {
    const q = inputCari.value.toLowerCase();
    const hasil = listMahasiswa.filter(m =>
        m.nama.toLowerCase().includes(q) || String(m.nim).toLowerCase().includes(q)
    );
    renderTabel(hasil);
});

// tampilkan data ke tabel, sekalian update jumlah
function renderTabel(data) {
    tabelBody.innerHTML = data.map(m => `
        <tr>
            <td>${m.nim}</td>
            <td>${m.nama}</td>
            <td>${m.jurusan}</td>
            <td>${m.email}</td>
            <td>
                <button onclick="editData(${m.id})">Edit</button>
                <button onclick="hapusData(${m.id})">Hapus</button>
            </td>
        </tr>
    `).join("");
    totalCounter.textContent = `Total Mahasiswa Terdaftar: ${listMahasiswa.length} Orang`;
}

// tambah atau edit tergantung idEdit
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nim = inputNim.value.trim();

    // tolak NIM yang sudah dipakai
    const duplikat = idEdit === null
        ? listMahasiswa.some(m => String(m.nim) === nim)
        : listMahasiswa.some(m => String(m.nim) === nim && m.id !== idEdit);

    if (duplikat) {
        alert("NIM sudah terdaftar!");
        return;
    }

    const body = {
        nim,
        nama: inputNama.value.trim(),
        jurusan: inputJurusan.value.trim(),
        email: inputEmail.value.trim()
    };

    const url = idEdit === null ? "/api/mahasiswa" : `/api/mahasiswa/${idEdit}`;
    await fetch(url, {
        method: idEdit === null ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    });

    resetForm();
    muatData();
});

// isi form ulang pas mau edit
function editData(id) {
    const m = listMahasiswa.find(m => m.id === id);
    if (!m) return;
    idEdit = id;
    inputNim.value = m.nim;
    inputNama.value = m.nama;
    inputJurusan.value = m.jurusan;
    inputEmail.value = m.email;
    btnSubmit.textContent = "Simpan Edit";
    btnBatal.hidden = false;
}

async function hapusData(id) {
    if (!confirm("Yakin hapus data ini?")) return;
    await fetch(`/api/mahasiswa/${id}`, { method: "DELETE" });
    muatData();
}

function resetForm() {
    idEdit = null;
    form.reset();
    btnSubmit.textContent = "Tambah";
    btnBatal.hidden = true;
}

btnBatal.addEventListener("click", resetForm);

muatData();
