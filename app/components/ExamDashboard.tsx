"use client";

import { useState } from "react";
import Link from "next/link";
import "./exam-dashboard.css";

type Exam = "NEET" | "JEE";

const syllabus = {
  Physics: [
    "Physics and Measurement",
    "Kinematics",
    "Laws of Motion",
    "Work, Energy and Power",
    "Rotational Motion",
    "Gravitation",
    "Thermodynamics",
    "Oscillations and Waves",
    "Electrostatics",
    "Current Electricity",
    "Magnetism",
    "Electromagnetic Induction",
    "Optics",
    "Atoms and Nuclei",
  ],

  Chemistry: [
    "Some Basic Concepts of Chemistry",
    "Atomic Structure",
    "Chemical Bonding",
    "Thermodynamics",
    "Equilibrium",
    "Solutions",
    "Electrochemistry",
    "Chemical Kinetics",
    "Coordination Compounds",
    "Hydrocarbons",
    "Organic Chemistry",
    "Biomolecules",
  ],

  Biology: [
    "The Living World",
    "Biological Classification",
    "Plant Kingdom",
    "Animal Kingdom",
    "Morphology of Flowering Plants",
    "Cell: The Unit of Life",
    "Biomolecules",
    "Cell Cycle and Cell Division",
    "Photosynthesis",
    "Human Physiology",
    "Reproduction",
    "Genetics and Evolution",
    "Biotechnology",
    "Ecology",
  ],

  Mathematics: [
    "Sets, Relations and Functions",
    "Complex Numbers",
    "Quadratic Equations",
    "Matrices and Determinants",
    "Permutations and Combinations",
    "Binomial Theorem",
    "Sequences and Series",
    "Limits and Continuity",
    "Differentiation",
    "Integration",
    "Differential Equations",
    "Coordinate Geometry",
    "Vector Algebra",
    "Three Dimensional Geometry",
    "Probability",
  ],
};

const menuItems = [
  { icon: "▦", name: "Dashboard" },
  { icon: "▤", name: "Chapters" },
  { icon: "✎", name: "Practice Tests" },
  { icon: "◷", name: "PYQs" },
  { icon: "▥", name: "My Progress" },
];

export default function ExamDashboard({
  exam,
}: {
  exam: Exam;
}) {
  const subjects =
    exam === "NEET"
      ? ["Physics", "Chemistry", "Biology"]
      : ["Physics", "Chemistry", "Mathematics"];

  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredChapters = subjects.flatMap((subject) => {
    if (
      selectedSubject !== "All" &&
      selectedSubject !== subject
    ) {
      return [];
    }

    return syllabus[
      subject as keyof typeof syllabus
    ]
      .filter((chapter) =>
        chapter.toLowerCase().includes(search.toLowerCase())
      )
      .map((chapter) => ({
        chapter,
        subject,
      }));
  });

  return (
    <div className="score-app">

      {/* SIDEBAR */}

      <aside
        className={`score-sidebar ${
          sidebarOpen ? "sidebar-open" : ""
        }`}
      >
        <div className="sidebar-logo">
          SCORE<span>.</span>
        </div>

        <div className="sidebar-label">MAIN MENU</div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => (
            <button
              key={item.name}
              type="button"
              className={
                activeMenu === item.name ? "active" : ""
              }
              onClick={() => {
                setActiveMenu(item.name);
                setSidebarOpen(false);
              }}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <Link href="/">← Back to Home</Link>
          <Link href={exam === "NEET" ? "/jee" : "/neet"}>
            Switch to {exam === "NEET" ? "JEE" : "NEET"}
          </Link>
        </div>
      </aside>

      {/* MAIN CONTENT */}

      <div className="score-main">

        {/* TOP HEADER */}

        <header className="dashboard-header">
          <button
            type="button"
            className="mobile-menu"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>

          <div>
            <h2>{activeMenu}</h2>
            <p>{exam} Preparation Dashboard</p>
          </div>

          <div className="dashboard-profile">
            <span className="profile-avatar">S</span>
            <span>Student</span>
          </div>
        </header>

        {/* DASHBOARD BODY */}

        <div className="dashboard-body">

          {activeMenu === "Dashboard" ||
          activeMenu === "Chapters" ? (
            <>
              {/* WELCOME BANNER */}

              <section className="welcome-banner">
                <div>
                  <span className="welcome-badge">
                    YOUR JOURNEY STARTS HERE
                  </span>

                  <h1>
                    Master Your Preparation.
                    <br />
                    Achieve Your Dream.
                  </h1>

                  <p>
                    Explore chapters, strengthen concepts,
                    and take your preparation to the next level.
                  </p>
                </div>

                <div className="banner-symbol">S</div>
              </section>

              {/* SUBJECTS */}

              <section className="dashboard-section">

                <div className="section-heading">
                  <div>
                    <h2>Explore Subjects</h2>
                    <p>Select a subject to explore its chapters</p>
                  </div>
                </div>

                <div className="subject-grid">

                  {subjects.map((subject) => (
                    <button
                      key={subject}
                      type="button"
                      className={`subject-card ${
                        selectedSubject === subject
                          ? "selected"
                          : ""
                      }`}
                      onClick={() => {
                        setSelectedSubject(subject);
                        setActiveMenu("Chapters");
                      }}
                    >
                      <div className="subject-icon">
                        {subject === "Physics"
                          ? "⚛"
                          : subject === "Chemistry"
                          ? "⚗"
                          : subject === "Biology"
                          ? "✿"
                          : "∑"}
                      </div>

                      <h3>{subject}</h3>

                      <p>
                        {
                          syllabus[
                            subject as keyof typeof syllabus
                          ].length
                        }{" "}
                        chapters
                      </p>

                      <span>Explore →</span>
                    </button>
                  ))}

                </div>
              </section>

              {/* CHAPTERS */}

              <section className="dashboard-section">

                <div className="section-heading">
                  <div>
                    <h2>Chapter Library</h2>
                    <p>Browse your study resources</p>
                  </div>
                </div>

                <div className="chapter-toolbar">

                  <input
                    type="search"
                    placeholder="Search chapters..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />

                  <select
                    value={selectedSubject}
                    onChange={(e) =>
                      setSelectedSubject(e.target.value)
                    }
                  >
                    <option value="All">All Subjects</option>

                    {subjects.map((subject) => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>

                </div>

                <div className="chapter-grid">

                  {filteredChapters.map((item) => (
                    <article
                      key={`${item.subject}-${item.chapter}`}
                      className="chapter-card"
                    >
                      <span className="chapter-subject">
                        {item.subject}
                      </span>

                      <h3>{item.chapter}</h3>

                      <p>
                        Notes, questions and tests can be
                        added here.
                      </p>

                      <span className="chapter-status">
                        Coming Soon
                      </span>
                    </article>
                  ))}

                  {filteredChapters.length === 0 && (
                    <p>No matching chapters found.</p>
                  )}

                </div>

              </section>
            </>
          ) : (
            <section className="placeholder-section">
              <h2>{activeMenu}</h2>
              <p>
                This feature will be available as SCORE
                continues to develop.
              </p>

              <button
                type="button"
                onClick={() => setActiveMenu("Dashboard")}
              >
                Return to Dashboard
              </button>
            </section>
          )}

        </div>
      </div>
    </div>
  );
}