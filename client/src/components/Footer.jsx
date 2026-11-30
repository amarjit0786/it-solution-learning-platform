
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Categories", href: "#categories" },
  { name: "Courses", href: "#courses" },
  { name: "About Us", href: "#about" },
  { name: "Reviews", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

const popularCategories = [
  "Web Development",
  "Programming",
  "UI/UX Design",
  "Data Analytics",
  "Cyber Security",
];

function Footer() {
  return (
    <footer className="scroll-mt-24 bg-slate-950 text-slate-300">

      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">

        {/* Brand Information */}
        <div>

          <a
            href="#home"
            className="inline-flex items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
              <SchoolOutlinedIcon fontSize="large" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-white">
                IT Solution
              </h2>

              <p className="text-xs text-slate-400">
                Learn. Build. Grow.
              </p>
            </div>
          </a>

          <p className="mt-6 max-w-xs text-sm leading-7 text-slate-400">
            Explore technology courses, develop practical skills
            and take the next step in your learning journey
            with IT Solution.
          </p>

        </div>

        {/* Quick Links */}
        <div>

          <h3 className="text-lg font-bold text-white">
            Quick Links
          </h3>

          <ul className="mt-6 space-y-4">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-sm text-slate-400 transition hover:text-blue-400"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

        </div>

        {/* Popular Categories */}
        <div>

          <h3 className="text-lg font-bold text-white">
            Popular Categories
          </h3>

          <ul className="mt-6 space-y-4">
            {popularCategories.map((category) => (
              <li key={category}>
                <a
                  href="#courses"
                  className="text-sm text-slate-400 transition hover:text-blue-400"
                >
                  {category}
                </a>
              </li>
            ))}
          </ul>

        </div>

        {/* Learning Information */}
        <div>

          <h3 className="text-lg font-bold text-white">
            Start Learning
          </h3>

          <p className="mt-6 text-sm leading-7 text-slate-400">
            Ready to explore new technologies and improve
            your skills?
          </p>

          <a
            href="#courses"
            className="mt-6 inline-flex items-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Explore Courses
          </a>

        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-800">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-center sm:px-8 md:flex-row md:text-left">

          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} IT Solution.
            All rights reserved.
          </p>

          <a
            href="#home"
            className="text-sm font-medium text-slate-400 transition hover:text-white"
          >
            Back to Top ↑
          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
