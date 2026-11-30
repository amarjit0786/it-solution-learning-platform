
import { useState } from "react";

import CodeIcon from "@mui/icons-material/Code";
import StorageIcon from "@mui/icons-material/Storage";
import TerminalIcon from "@mui/icons-material/Terminal";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import QueryStatsIcon from "@mui/icons-material/QueryStats";
import SecurityIcon from "@mui/icons-material/Security";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";

// Sample Course Data
const courses = [
  {
    id: 1,
    title: "Frontend Web Development",
    category: "Web Development",
    level: "Beginner",
    duration: "6 Weeks",
    icon: CodeIcon,
    gradient: "from-blue-600 via-indigo-600 to-violet-700",
    topics: ["HTML", "CSS", "JavaScript", "React"],
    description:
      "Learn how to create modern, responsive and interactive websites using frontend technologies.",
    outcomes: [
      "Build responsive websites",
      "Understand HTML, CSS and JavaScript",
      "Create interactive React applications",
    ],
  },
  {
    id: 2,
    title: "MERN Stack Development",
    category: "Full Stack Development",
    level: "Intermediate",
    duration: "10 Weeks",
    icon: StorageIcon,
    gradient: "from-emerald-600 via-teal-600 to-cyan-700",
    topics: ["MongoDB", "Express", "React", "Node.js"],
    description:
      "Learn full stack web development and build complete applications using the MERN stack.",
    outcomes: [
      "Develop REST APIs",
      "Connect applications with MongoDB",
      "Build full stack web applications",
    ],
  },
  {
    id: 3,
    title: "Python Programming",
    category: "Programming",
    level: "Beginner",
    duration: "8 Weeks",
    icon: TerminalIcon,
    gradient: "from-amber-500 via-orange-600 to-red-600",
    topics: ["Python", "Functions", "OOP", "Projects"],
    description:
      "Start programming with Python and understand important programming concepts through practical examples.",
    outcomes: [
      "Understand Python fundamentals",
      "Write functions and classes",
      "Create beginner Python projects",
    ],
  },
  {
    id: 4,
    title: "UI/UX Design",
    category: "Design",
    level: "Beginner",
    duration: "5 Weeks",
    icon: DesignServicesIcon,
    gradient: "from-fuchsia-600 via-purple-600 to-indigo-700",
    topics: ["Design", "Wireframes", "Figma", "Prototypes"],
    description:
      "Learn how to design attractive and user-friendly interfaces for modern websites and applications.",
    outcomes: [
      "Understand UI/UX principles",
      "Create wireframes",
      "Design interactive prototypes",
    ],
  },
  {
    id: 5,
    title: "Data Analytics",
    category: "Data Science",
    level: "Intermediate",
    duration: "8 Weeks",
    icon: QueryStatsIcon,
    gradient: "from-sky-600 via-cyan-600 to-blue-700",
    topics: ["Excel", "SQL", "Python", "Power BI"],
    description:
      "Learn how to analyze data, discover useful insights and create meaningful visual reports.",
    outcomes: [
      "Understand data analysis",
      "Work with SQL and Python",
      "Create interactive dashboards",
    ],
  },
  {
    id: 6,
    title: "Cyber Security",
    category: "Security",
    level: "Beginner",
    duration: "6 Weeks",
    icon: SecurityIcon,
    gradient: "from-slate-700 via-slate-800 to-blue-950",
    topics: ["Networking", "Security", "Linux", "Basics"],
    description:
      "Understand cybersecurity fundamentals, network security concepts and safe computing practices.",
    outcomes: [
      "Understand security fundamentals",
      "Learn networking basics",
      "Recognize common security threats",
    ],
  },
];

function FeaturedCourses() {
  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <section
      id="courses"
      className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">

          <span className="inline-block rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            OUR POPULAR COURSES
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Explore Our Featured
            <span className="text-blue-700"> Courses</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            Discover professional courses designed to help you
            learn new technologies, improve your skills and
            achieve your career goals.
          </p>

        </div>

        {/* Course Cards */}
        <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {courses.map((course) => {
            const CourseIcon = course.icon;

            return (
              <div
                key={course.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >

                {/* Course Visual */}
                <div
                  className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${course.gradient}`}
                >

                  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />

                  <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-white/10" />

                  <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/30 bg-white/15 text-white shadow-lg backdrop-blur-sm transition duration-300 group-hover:scale-110">
                    <CourseIcon sx={{ fontSize: 52 }} />
                  </div>

                  <span className="absolute left-5 top-5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {course.category}
                  </span>

                </div>

                {/* Course Information */}
                <div className="p-6">

                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {course.level}
                    </span>

                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <AccessTimeIcon sx={{ fontSize: 15 }} />
                      {course.duration}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-slate-900 transition group-hover:text-blue-700">
                    {course.title}
                  </h3>

                  <p className="mt-3 min-h-20 text-sm leading-6 text-slate-600">
                    {course.description}
                  </p>

                  {/* Topics */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {course.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-md bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-600"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  {/* Details Button */}
                  <div className="mt-6 border-t border-slate-100 pt-5">

                    <button
                      type="button"
                      onClick={() => setSelectedCourse(course)}
                      className="inline-flex w-full items-center justify-between font-semibold text-blue-700 transition hover:text-blue-900"
                    >
                      View Details
                      <ArrowForwardIcon
                        className="transition group-hover:translate-x-1"
                        fontSize="small"
                      />
                    </button>

                  </div>

                </div>
              </div>
            );
          })}

        </div>

        {/* Bottom Message */}
        <div className="mt-14 text-center">
          <p className="text-slate-600">
            Start learning today and build a better tomorrow.
          </p>
        </div>

      </div>

      {/* Course Details Modal */}
      <Dialog
        open={Boolean(selectedCourse)}
        onClose={() => setSelectedCourse(null)}
        fullWidth
        maxWidth="sm"
      >
        {selectedCourse && (
          <>
            <DialogTitle className="font-bold">
              {selectedCourse.title}
            </DialogTitle>

            <DialogContent dividers>

              <div className="mb-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
                  {selectedCourse.level}
                </span>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                  {selectedCourse.duration}
                </span>
              </div>

              <p className="leading-7 text-slate-600">
                {selectedCourse.description}
              </p>

              <h4 className="mt-6 font-bold text-slate-900">
                Topics Covered
              </h4>

              <div className="mt-3 flex flex-wrap gap-2">
                {selectedCourse.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-md bg-slate-100 px-3 py-2 text-sm text-slate-700"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <h4 className="mt-6 font-bold text-slate-900">
                What You Will Learn
              </h4>

              <ul className="mt-3 space-y-3">
                {selectedCourse.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <span className="font-bold text-green-600">✓</span>
                    {outcome}
                  </li>
                ))}
              </ul>

            </DialogContent>

            <DialogActions className="p-4">
              <Button
                onClick={() => setSelectedCourse(null)}
                variant="contained"
              >
                Close
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </section>
  );
}

export default FeaturedCourses;
