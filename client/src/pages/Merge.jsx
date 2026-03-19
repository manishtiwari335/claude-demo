import { useState, useRef, useCallback } from 'react';

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function Toast({ msg, type, onClose }) {
  return (
    <div className={`toast ${type}`}>
      <i className={`bi ${type === 'success' ? 'bi-check-circle-fill success' : 'bi-exclamation-circle-fill error'}`} />
      <span>{msg}</span>
      <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginLeft: 8 }}>
        <i className="bi bi-x-lg" />
      </button>
    </div>
  );
}

export default function Merge() {
  const [files, setFiles] = useState([]);
  const [dragover, setDragover] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const inputRef = useRef(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  };

  const ACCEPTED = new Set([
    'application/pdf',
    'image/png', 'image/jpeg', 'image/jpg',
    'image/webp', 'image/gif', 'image/bmp', 'image/tiff',
  ]);

  const addFiles = useCallback((incoming) => {
    const valid = incoming.filter((f) => ACCEPTED.has(f.type));
    if (valid.length < incoming.length)
      showToast('Some files were skipped (only PDF & images allowed).', 'error');
    if (!valid.length) return;
    setFiles((prev) => {
      const existing = new Set(prev.map((f) => f.name + f.size));
      const unique = valid.filter((f) => !existing.has(f.name + f.size));
      return [...prev, ...unique];
    });
  }, []);

  const removeFile = (index) => setFiles((prev) => prev.filter((_, i) => i !== index));

  const handleDrop = (e) => {
    e.preventDefault();
    setDragover(false);
    addFiles(Array.from(e.dataTransfer.files));
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      showToast('Add at least 2 files to merge.', 'error');
      return;
    }
    setLoading(true);
    try {
      const form = new FormData();
      files.forEach((f) => form.append('pdfs', f));

      const res = await fetch('/api/merge', { method: 'POST', body: form });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Merge failed.');
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `merged_${Date.now()}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Files merged successfully!', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="page-header">
        <div className="container">
          <div className="badge-pill"><i className="bi bi-file-earmark-plus-fill" /> PDF &amp; Image Merger</div>
          <h1 className="page-title">Merge PDFs &amp; Images</h1>
          <p className="page-subtitle">Upload PDFs and images in any order — we'll combine them into one PDF in seconds.</p>
        </div>
      </div>

      <div className="merge-page">
        <div className="container">

          {/* Upload Zone */}
          <div className="upload-card">
            <div
              className={`upload-zone ${dragover ? 'dragover' : ''}`}
              onClick={() => inputRef.current.click()}
              onDragOver={(e) => { e.preventDefault(); setDragover(true); }}
              onDragLeave={() => setDragover(false)}
              onDrop={handleDrop}
            >
              <div className="upload-icon"><i className="bi bi-cloud-arrow-up-fill" /></div>
              <h4 className="upload-title">Drop PDFs or images here</h4>
              <p className="upload-subtitle">or click to browse from your device</p>
              <span className="upload-hint">PDF · PNG · JPG · WebP · GIF · BMP · TIFF</span>
              <input
                ref={inputRef}
                type="file"
                accept="application/pdf,image/png,image/jpeg,image/webp,image/gif,image/bmp,image/tiff"
                multiple
                style={{ display: 'none' }}
                onChange={(e) => addFiles(Array.from(e.target.files))}
              />
            </div>
          </div>

          {/* File List */}
          {files.length > 0 && (
            <div className="file-list-card">
              <div className="file-list-header">
                <div className="file-list-title">
                  <i className="bi bi-list-ul" /> Files to Merge
                </div>
                <span className="file-count">{files.length} file{files.length !== 1 ? 's' : ''}</span>
              </div>

              <div className="file-list">
                {files.map((file, i) => (
                  <div className="file-item" key={`${file.name}-${file.size}-${i}`}>
                    <i className={`bi ${file.type === 'application/pdf' ? 'bi-file-earmark-pdf-fill' : 'bi-file-earmark-image-fill'} file-pdf-icon`}
                       style={{ color: file.type === 'application/pdf' ? 'var(--accent)' : '#38bdf8' }} />
                    <span className="file-name" title={file.name}>{file.name}</span>
                    <span className="file-type-badge" style={{
                      fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px', borderRadius: 100,
                      background: file.type === 'application/pdf' ? 'rgba(255,101,132,0.15)' : 'rgba(56,189,248,0.15)',
                      color: file.type === 'application/pdf' ? 'var(--accent)' : '#38bdf8',
                      flexShrink: 0, textTransform: 'uppercase', letterSpacing: '0.5px',
                    }}>
                      {file.type === 'application/pdf' ? 'PDF' : file.name.split('.').pop().toUpperCase()}
                    </span>
                    <span className="file-size">{formatSize(file.size)}</span>
                    <button className="file-remove" onClick={() => removeFile(i)} title="Remove">
                      <i className="bi bi-x-lg" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="merge-actions">
                <button className="btn-ghost" onClick={() => setFiles([])}>
                  <i className="bi bi-trash" /> Clear All
                </button>
                <button className="btn-primary" onClick={handleMerge} disabled={loading}>
                  {loading
                    ? <><span className="spinner" style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.7s linear infinite' }} /> Merging...</>
                    : <><i className="bi bi-file-earmark-zip-fill" /> Merge PDFs</>
                  }
                </button>
              </div>
            </div>
          )}

          {/* Info Cards */}
          <div className="info-grid">
            <div className="info-card">
              <i className="bi bi-shield-check-fill info-icon" />
              <div>
                <div className="info-title">Secure</div>
                <div className="info-text">Files stay on your server</div>
              </div>
            </div>
            <div className="info-card">
              <i className="bi bi-clock-fill info-icon" />
              <div>
                <div className="info-title">Fast</div>
                <div className="info-text">Results in seconds</div>
              </div>
            </div>
            <div className="info-card">
              <i className="bi bi-gift-fill info-icon" />
              <div>
                <div className="info-title">Free</div>
                <div className="info-text">No limits, no cost</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Toast */}
      {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </>
  );
}
