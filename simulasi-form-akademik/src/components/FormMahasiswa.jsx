function FormMahasiswa({
  mahasiswa,
  handleMahasiswa,
  submitMahasiswa,
  resetMahasiswa,
  hasil,
}) {
  return (
    <section className="form-card">
      <h2>1. Form Data Mahasiswa</h2>
      <form onSubmit={submitMahasiswa}>
        <div className="form-group">
          <label htmlFor="mhs-nama">Nama Lengkap</label>
          <input
            type="text"
            id="mhs-nama"
            name="nama"
            placeholder="Masukkan nama mahasiswa"
            value={mahasiswa.nama}
            onChange={handleMahasiswa}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="mhs-nim">NIM</label>
          <input
            type="text"
            id="mhs-nim"
            name="nim"
            placeholder="Masukkan NIM"
            value={mahasiswa.nim}
            onChange={handleMahasiswa}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="mhs-email">Email</label>
          <input
            type="email"
            id="mhs-email"
            name="email"
            placeholder="nama@email.com"
            value={mahasiswa.email}
            onChange={handleMahasiswa}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="mhs-prodi">Program Studi</label>
          <select
            id="mhs-prodi"
            name="prodi"
            value={mahasiswa.prodi}
            onChange={handleMahasiswa}
            required
          >
            <option value="">-- Pilih Program Studi --</option>
            <option value="Teknologi Rekayasa Perangkat Lunak">
              Teknologi Rekayasa Perangkat Lunak
            </option>
            <option value="Teknologi Rekayasa Mekatronika">
              Teknologi Rekayasa Mekatronika
            </option>
            <option value="Teknologi Rekayasa Manufaktur">
              Teknologi Rekayasa Manufaktur
            </option>
            <option value="Teknik Listrik">Teknik Listrik</option>
          </select>
        </div>

        <div className="form-group">
          <label>Jenis Kelamin</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="gender"
                value="Laki-laki"
                checked={mahasiswa.gender === "Laki-laki"}
                onChange={handleMahasiswa}
                required
              />{" "}
              Laki-laki
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="Perempuan"
                checked={mahasiswa.gender === "Perempuan"}
                onChange={handleMahasiswa}
                required
              />{" "}
              Perempuan
            </label>
          </div>
        </div>

        <div className="button-group">
          <button type="submit" className="btn-primary">
            Simpan Data
          </button>
          <button type="button" className="btn-secondary" onClick={resetMahasiswa}>
            Reset
          </button>
        </div>
      </form>

      {hasil && (
        <div className="hasil">
          <h3>Hasil Data Mahasiswa:</h3>
          <p><strong>Nama:</strong> {hasil.nama}</p>
          <p><strong>NIM:</strong> {hasil.nim}</p>
          <p><strong>Email:</strong> {hasil.email}</p>
          <p><strong>Program Studi:</strong> {hasil.prodi}</p>
          <p><strong>Jenis Kelamin:</strong> {hasil.gender}</p>
        </div>
      )}
    </section>
  );
}

export default FormMahasiswa;