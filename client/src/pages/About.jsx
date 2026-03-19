const built = [
  'Node.js & Express',
  'React 18 + Vite',
  'pdf-lib (PDF merging)',
  'React Router v6',
];

const roadmap = [
  'Drag & drop reorder',
  'PDF split feature',
  'Compress PDFs',
  'Convert to PDF',
];

export default function About() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <div className="badge-pill"><i className="bi bi-info-circle-fill" /> About</div>
          <h1 className="page-title">About PDFusion</h1>
          <p className="page-subtitle">A simple, powerful tool built to make PDF management effortless for everyone.</p>
        </div>
      </div>

      <div className="about-page">
        <div className="container">
          <div className="about-inner">

            <div className="about-main">
              <div className="about-icon">
                <i className="bi bi-file-earmark-pdf-fill" />
              </div>
              <h3>What is PDFusion?</h3>
              <p>
                PDFusion is a lightweight React + Node.js web application that lets you merge multiple PDF
                files into a single document. Built with simplicity in mind — no accounts, no watermarks,
                no subscriptions. Just upload, merge, and download.
              </p>
            </div>

            <div className="tech-grid">
              <div className="tech-card">
                <div className="tech-card-icon"><i className="bi bi-code-slash" /></div>
                <h5>Built With</h5>
                <ul className="tech-list">
                  {built.map((item) => (
                    <li key={item}>
                      <i className="bi bi-check-circle-fill done" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="tech-card">
                <div className="tech-card-icon"><i className="bi bi-rocket-takeoff-fill" /></div>
                <h5>Roadmap</h5>
                <ul className="tech-list">
                  {roadmap.map((item) => (
                    <li key={item}>
                      <i className="bi bi-circle pending" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
