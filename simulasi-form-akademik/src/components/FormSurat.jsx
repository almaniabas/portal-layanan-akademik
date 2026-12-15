function FormSurat({
  surat,
  handleSurat,
  submitSurat,
  resetSurat,
  hasil,
}) {
  return (
    <section className="form-card">
      <h2>2. Form Pengajuan Surat</h2>
      <form onSubmit={submitSurat}>
        <div className="form-group">
          <label htmlFor="surat-nama">Nama Pemohon</label>
          <input
            type="text"
            id="surat-nama"
            name="nama"
            placeholder="Masukkan nama pemohon"
            value={surat.nama}
            onChange={handleSurat}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="surat-jenis">Jenis Surat</label>
          <select
            id="surat-jenis"
            name="jenisSurat"
            value={surat.jenisSurat}
            onChange={handleSurat}
            required
          >
            <option value="">-- Pilih Jenis Surat --</option>
            <option value="Surat Keterangan Aktif Kuliah">
              Surat Keterangan Aktif Kuliah
            </option>
            <option value="Surat Pengantar Magang / PKL">
              Surat Pengantar Magang / PKL
            </option>
            <option value="Surat Izin Penelitian Tugas Akhir">
              Surat Izin Penelitian Tugas Akhir
            </option>
            <option value="Surat Rekomendasi Beasiswa">
              Surat Rekomendasi Beasiswa
            </option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="surat-tanggal">Tanggal Pengajuan</label>
          <input
            type="date"
            id="surat-tanggal"
            name="tanggal"
            value={surat.tanggal}
            onChange={handleSurat}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="surat-keperluan">Keperluan</label>
          <textarea
            id="surat-keperluan"
            name="keperluan"
            rows="3"
            placeholder="Tuliskan keperluan pengajuan surat"
            value={surat.keperluan}
            onChange={handleSurat}
            required
          />
        </div>

        <div className="button-group">
          <button type="submit" className="btn-primary">
            Ajukan Surat
          </button>
          <button type="button" className="btn-secondary" onClick={resetSurat}>
            Reset
          </button>
        </div>
      </form>

      {hasil && (
        <div className="hasil">
          <h3>Hasil Pengajuan Surat:</h3>
          <p><strong>Nama:</strong> {hasil.nama}</p>
          <p><strong>Jenis Surat:</strong> {hasil.jenisSurat}</p>
          <p><strong>Tanggal Pengajuan:</strong> {hasil.tanggal}</p>
          <p><strong>Keperluan:</strong> {hasil.keperluan}</p>
        </div>
      )}
    </section>
  );
}

export default FormSurat;