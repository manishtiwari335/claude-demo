import { Link } from 'react-router-dom';

const features = [
  { icon: 'bi-lightning-charge-fill', title: 'Blazing Fast', desc: 'Merge your PDFs in seconds. No waiting, no queues — just instant results.' },
  { icon: 'bi-shield-lock-fill',      title: '100% Secure',  desc: 'Files are processed on the server and never shared with third parties.' },
  { icon: 'bi-sort-numeric-down',     title: 'Drag & Reorder', desc: 'Drag and drop files to reorder them exactly as you need before merging.' },
  { icon: 'bi-infinity',              title: 'No Limits',    desc: 'Merge as many PDFs as you want with no file count restrictions.' },
  { icon: 'bi-download',              title: 'Instant Download', desc: 'Download your merged PDF immediately after processing with one click.' },
  { icon: 'bi-phone-fill',            title: 'Mobile Friendly', desc: 'Works perfectly on any device — desktop, tablet, or smartphone.' },
];

const steps = [
  { num: '01', icon: 'bi-upload',       title: 'Upload Files',   desc: 'Select or drag & drop the PDF files you want to merge.' },
  { num: '02', icon: 'bi-arrows-move',  title: 'Arrange Order',  desc: 'Reorder files into your desired sequence before merging.' },
  { num: '03', icon: 'bi-download',     title: 'Download',       desc: 'Hit Merge and download your combined PDF instantly.' },
];

export default function Home() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-shapes">
          <div className="shape shape-1" />
          <div className="shape shape-2" />
          <div className="shape shape-3" />
        </div>

        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="badge-pill">
                <i className="bi bi-stars" /> Free &amp; Unlimited Merging
              </div>
              <h1 className="hero-title">
                Merge PDFs<br />
                <span className="gradient-text">Effortlessly.</span>
              </h1>
              <p className="hero-subtitle">
                Combine multiple PDF files into one seamless document in seconds.
                No sign-up, no watermarks — just fast, secure merging.
              </p>
              <div className="hero-cta">
                <Link to="/merge" className="btn-primary lg">
                  <i className="bi bi-lightning-fill" /> Start Merging
                </Link>
                <Link to="/about" className="btn-outline">
                  <i className="bi bi-play-circle" /> Learn More
                </Link>
              </div>
              <div className="hero-stats">
                <div className="stat-item">
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Free</span>
                </div>
                <div className="stat-divider" />
                <div className="stat-item">
                  <span className="stat-number">Instant</span>
                  <span className="stat-label">Processing</span>
                </div>
                <div className="stat-divider" />
                <div className="stat-item">
                  <span className="stat-number">Secure</span>
                  <span className="stat-label">Local Files</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="pdf-stack">
                <div className="pdf-card pdf-card-back">
                  <i className="bi bi-file-earmark-pdf-fill" style={{ color: 'var(--accent)' }} />
                  <span>document_2.pdf</span>
                </div>
                <div className="pdf-card pdf-card-mid">
                  <i className="bi bi-file-earmark-pdf-fill" style={{ color: 'var(--accent)' }} />
                  <span>document_1.pdf</span>
                </div>
                <div className="pdf-card pdf-card-front">
                  <div className="merge-badge"><i className="bi bi-check-lg" /></div>
                  <i className="bi bi-file-earmark-pdf-fill" style={{ color: 'var(--primary)' }} />
                  <span>merged_output.pdf</span>
                  <div className="pdf-lines">
                    <div className="pdf-line" />
                    <div className="pdf-line" style={{ width: '75%' }} />
                    <div className="pdf-line" style={{ width: '50%' }} />
                  </div>
                </div>
                <div className="bounce-arrow">
                  <i className="bi bi-arrow-down-circle-fill" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="badge-pill"><i className="bi bi-grid" /> Features</div>
            <h2 className="section-title">Everything you need</h2>
            <p className="section-subtitle">Powerful PDF merging with a focus on simplicity and speed.</p>
          </div>
          <div className="features-grid">
            {features.map((f) => (
              <div className="feature-card" key={f.title}>
                <div className="feature-icon"><i className={`bi ${f.icon}`} /></div>
                <h4 className="feature-title">{f.title}</h4>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="section tinted">
        <div className="container">
          <div className="section-header">
            <div className="badge-pill"><i className="bi bi-map" /> How It Works</div>
            <h2 className="section-title">Three simple steps</h2>
            <p className="section-subtitle">Get your merged PDF in under a minute.</p>
          </div>
          <div className="steps-grid">
            {steps.map((s) => (
              <div className="step-card" key={s.num}>
                <div className="step-number">{s.num}</div>
                <div className="step-icon"><i className={`bi ${s.icon}`} /></div>
                <h5 className="step-title">{s.title}</h5>
                <p className="step-desc">{s.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/merge" className="btn-primary lg">
              <i className="bi bi-file-earmark-plus" /> Try It Now — It's Free
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
