function App() {
  const brand = {
    nameFirst: "Job",
    nameHighlight: "Deck",
    logo: "https://api.iconify.design/lucide/layers.svg?color=%232563eb",
    logoAlt: "Job Deck logo",
  };

  const job = {
    id: 1,
    company: "TCS",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/29/Tcs-logo-1.svg",
    role: "Frontend Developer (React)",
    location: "Bangalore",
    packageLPA: 8, // Set to null or 0 to display "Not Disclosed"
    status: "Under Progress",
    hrName: "Ananya Sharma",
    hrEmail: "careers@tcs.com",
    linkedin: "https://www.linkedin.com/company/tata-consultancy-services/",
    description:
      "Build responsive web interfaces using React, JavaScript, HTML, and CSS in collaboration with product and backend teams.",
  };

  const isPackageDisclosed =
    typeof job.packageLPA === "number" && job.packageLPA > 0;

  const packageDisplay = isPackageDisclosed
    ? `${job.packageLPA} LPA`
    : "Not Disclosed";

  const monthlyDisplay = isPackageDisclosed
    ? `₹${Math.round((job.packageLPA * 100000) / 12).toLocaleString("en-IN")} / month`
    : "Not Disclosed";

  return (
    <>
      <header className="navbar">
        <div className="logo">
          <img src={brand.logo} alt={brand.logoAlt} />
          <h1>
            {brand.nameFirst}
            <span>{brand.nameHighlight}</span>
          </h1>
        </div>
      </header>

      <main className="container">
        <h2>Openings</h2>

        <article className="card">
          <div className="card-header">
            <img
              className="company-logo"
              src={job.logo}
              alt={`${job.company} logo`}
            />
            <div className="card-title">
              <h3>{job.role}</h3>
              <p className="muted">
                {job.company} &bull; {job.location}
              </p>
            </div>
            <span className="status-badge">{job.status}</span>
          </div>

          <div className="card-details">
            <div>
              <p className="muted label">Package</p>
              <p className="value">{packageDisplay}</p>
            </div>
            <div>
              <p className="muted label">Estimated Monthly</p>
              <p className="value">{monthlyDisplay}</p>
            </div>
          </div>

          <div className="card-meta muted">
            <span>HR: {job.hrName}</span>
            <span>Email: {job.hrEmail}</span>
            <a href={job.linkedin} target="_blank" rel="noreferrer">
              LinkedIn Profile
            </a>
          </div>

          <div className="card-footer">
            <button type="button" className="btn-primary">
              Know More
            </button>
          </div>
        </article>
      </main>
    </>
  );
}

export default App;
