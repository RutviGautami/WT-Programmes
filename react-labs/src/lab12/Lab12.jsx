import React from 'react';
import { Routes, Route, NavLink, Navigate } from 'react-router-dom';

function makePage(title, subtitle, details) {
  return function PageComponent() {
    return (
      <div className="p-4 bg-white border rounded">
        <h4 className="text-primary">{title}</h4>
        <p className="lead mb-2">{subtitle}</p>
        <p className="text-muted mb-0">{details}</p>
      </div>
    );
  };
}

export const HomePage = makePage('1. Home', 'Welcome to Darshan University CS Portal', 'Main landing page for the 15-page static React Router website.');
export const AboutPage = makePage('2. About Us', 'About Department of Computer Science', 'Established to nurture industry-ready software engineers.');
export const CoursesPage = makePage('3. Courses', '2301CS303 - Web Technology & Core CS', 'Covers JavaScript, ReactJS, NodeJS, ExpressJS, and MongoDB.');
export const FacultyPage = makePage('4. Faculty', 'Experienced Academic Mentors', 'Dedicated professors and industry practitioners guiding students.');
export const ContactPage = makePage('5. Contact', 'Get in Touch', 'Rajkot - Morbi Highway, Gujarat | info@darshan.ac.in');

export const StudentsPage = makePage('6. Students', 'Student Life & Academic Achievements', 'Over 1,500 active CSE students participating in hackathons.');
export const LibraryPage = makePage('7. Library', 'Central Knowledge Resource Center', '25,000+ technical books, IEEE journals, and digital reading rooms.');
export const LabsPage = makePage('8. Labs', 'High-Performance Computing Labs', 'Equipped with modern systems for full-stack MERN development.');
export const PlacementsPage = makePage('9. Placements', 'Campus Recruitment & Internships', 'Top recruiters visiting annually with strong placement records.');
export const EventsPage = makePage('10. Events', 'TechFests, Seminars & Coding Contests', 'Annual Frolic TechFest, workshops, and coding marathons.');
export const GalleryPage = makePage('11. Gallery', 'Campus & Event Highlights', 'Snapshots from convocation, labs, and cultural events.');
export const AdmissionsPage = makePage('12. Admissions', 'B.Tech / M.Tech / Diploma Admissions', 'Step-by-step admission eligibility and counseling schedule.');
export const AlumniPage = makePage('13. Alumni', 'Global Alumni Network', 'Graduates working in leading product and cloud companies.');
export const BlogPage = makePage('14. Blog', 'Engineering Articles & Tutorials', 'Student and faculty write-ups on MERN, AI, and Cloud.');
export const FaqPage = makePage('15. FAQ', 'Frequently Asked Questions', 'Answers to common queries on curriculum, exams, and hostels.');

const fivePages = [
  { path: 'home', label: 'Home', Component: HomePage },
  { path: 'about', label: 'About', Component: AboutPage },
  { path: 'courses', label: 'Courses', Component: CoursesPage },
  { path: 'faculty', label: 'Faculty', Component: FacultyPage },
  { path: 'contact', label: 'Contact', Component: ContactPage },
];

const extraTenPages = [
  { path: 'students', label: 'Students', Component: StudentsPage },
  { path: 'library', label: 'Library', Component: LibraryPage },
  { path: 'labs', label: 'Labs', Component: LabsPage },
  { path: 'placements', label: 'Placements', Component: PlacementsPage },
  { path: 'events', label: 'Events', Component: EventsPage },
  { path: 'gallery', label: 'Gallery', Component: GalleryPage },
  { path: 'admissions', label: 'Admissions', Component: AdmissionsPage },
  { path: 'alumni', label: 'Alumni', Component: AlumniPage },
  { path: 'blog', label: 'Blog', Component: BlogPage },
  { path: 'faq', label: 'FAQ', Component: FaqPage },
];

const allFifteenPages = [...fivePages, ...extraTenPages];

export default function Lab12() {
  return (
    <div className="card shadow-sm">
      <div className="card-header bg-secondary text-white">
        <h5 className="mb-0">Lab 12: React Router (5-Page &amp; 15-Page Static Website)</h5>
      </div>
      <div className="card-body">
        <div className="mb-2">
          <small className="text-muted fw-bold d-block mb-1">Core 5 Pages (Lab 12.2) + Extended 10 Pages = 15 Components (Lab 12.3):</small>
          <div className="d-flex flex-wrap gap-1">
            {allFifteenPages.map((p, idx) => (
              <NavLink
                key={p.path}
                to={`/lab12/${p.path}`}
                className={({ isActive }) =>
                  `btn btn-sm ${isActive ? 'btn-primary' : idx < 5 ? 'btn-outline-primary' : 'btn-outline-secondary'}`
                }
              >
                {idx + 1}. {p.label}
              </NavLink>
            ))}
          </div>
        </div>

        <Routes>
          <Route index element={<Navigate to="home" replace />} />
          {allFifteenPages.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
        </Routes>
      </div>
    </div>
  );
}
