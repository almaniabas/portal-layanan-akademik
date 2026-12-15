import { useState } from "react";
import "./App.css";
import FormMahasiswa from "./components/FormMahasiswa";
import FormSurat from "./components/FormSurat";
import FormFeedback from "./components/FormFeedback";

function App() {
  // 1. State Form Mahasiswa
  const [mahasiswa, setMahasiswa] = useState({
    nama: "",
    nim: "",
    email: "",
    prodi: "",
    gender: "",
  });
  const [hasilMahasiswa, setHasilMahasiswa] = useState(null);

  // 2. State Form Pengajuan Surat
  const [surat, setSurat] = useState({
    nama: "",
    jenisSurat: "",
    tanggal: "",
    keperluan: "",
  });
  const [hasilSurat, setHasilSurat] = useState(null);

  // 3. State Form Feedback
  const [feedback, setFeedback] = useState({
    nama: "",
    penilaian: "",
    pesan: "",
  });
  const [hasilFeedback, setHasilFeedback] = useState(null);

  // Handler Form Mahasiswa
  function handleMahasiswa(e) {
    const { name, value } = e.target;
    setMahasiswa({ ...mahasiswa, [name]: value });
  }

  function submitMahasiswa(e) {
    e.preventDefault();
    setHasilMahasiswa({ ...mahasiswa });
    alert("Data mahasiswa berhasil disimpan!");
  }

  function resetMahasiswa() {
    setMahasiswa({
      nama: "",
      nim: "",
      email: "",
      prodi: "",
      gender: "",
    });
    setHasilMahasiswa(null);
  }

  // Handler Form Pengajuan Surat
  function handleSurat(e) {
    const { name, value } = e.target;
    setSurat({ ...surat, [name]: value });
  }

  function submitSurat(e) {
    e.preventDefault();
    setHasilSurat({ ...surat });
    alert("Pengajuan surat berhasil dikirim!");
  }

  function resetSurat() {
    setSurat({
      nama: "",
      jenisSurat: "",
      tanggal: "",
      keperluan: "",
    });
    setHasilSurat(null);
  }

  // Handler Form Feedback
  function handleFeedback(e) {
    const { name, value } = e.target;
    setFeedback({ ...feedback, [name]: value });
  }

  function submitFeedback(e) {
    e.preventDefault();
    setHasilFeedback({ ...feedback });
    alert("Feedback berhasil dikirim!");
  }

  function resetFeedback() {
    setFeedback({
      nama: "",
      penilaian: "",
      pesan: "",
    });
    setHasilFeedback(null);
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Portal Layanan Akademik</h1>
        <p>Simulasi Pemrosesan Form pada React</p>
      </header>

      <FormMahasiswa
        mahasiswa={mahasiswa}
        handleMahasiswa={handleMahasiswa}
        submitMahasiswa={submitMahasiswa}
        resetMahasiswa={resetMahasiswa}
        hasil={hasilMahasiswa}
      />

      <FormSurat
        surat={surat}
        handleSurat={handleSurat}
        submitSurat={submitSurat}
        resetSurat={resetSurat}
        hasil={hasilSurat}
      />

      <FormFeedback
        feedback={feedback}
        handleFeedback={handleFeedback}
        submitFeedback={submitFeedback}
        resetFeedback={resetFeedback}
        hasil={hasilFeedback}
      />
    </div>
  );
}

export default App;