
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import CodeIcon from "@mui/icons-material/Code";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-24 relative overflow-hidden bg-slate-50"
    >
      {/* Background Decoration */}
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">

        {/* Left Content */}
        <div className="relative z-10">

          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            <AutoAwesomeIcon fontSize="small" />
            Learn Something New Every Day
          </div>

          {/* Heading */}
          <h1 className="max-w-xl text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem]">
            Upgrade Your Skills.
            <span className="mt-2 block text-blue-700">
              Unlock Your Potential.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Discover professional IT courses, learn modern
            technologies and develop the skills you need
            to build a successful career.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">

            <a
              href="#courses"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:bg-blue-800"
            >
              Explore Courses
              <ArrowForwardIcon />
            </a>

            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-4 font-semibold text-slate-700 transition duration-300 hover:border-blue-600 hover:text-blue-700"
            >
              <PlayArrowIcon />
              Learn More
            </a>

          </div>

          {/* Benefits */}
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">

            <div className="flex items-center gap-2">
              <CheckCircleIcon
                className="text-green-600"
                fontSize="small"
              />
              Practical Learning
            </div>

            <div className="flex items-center gap-2">
              <CheckCircleIcon
                className="text-green-600"
                fontSize="small"
              />
              Expert Content
            </div>

            <div className="flex items-center gap-2">
              <CheckCircleIcon
                className="text-green-600"
                fontSize="small"
              />
              Learn at Your Pace
            </div>

          </div>
        </div>

        {/* Right Dashboard Illustration */}
        <div className="relative mx-auto w-full max-w-xl">

          {/* Background Glow */}
          <div
            className="pointer-events-none absolute inset-8 rounded-full bg-blue-200/60 blur-3xl"
            aria-hidden="true"
          />

          {/* Dashboard Card */}
          <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8">

            {/* Dashboard Header */}
            <div className="flex items-center justify-between gap-4">

              <div>
                <p className="text-sm text-slate-500">
                  Welcome back!
                </p>

                <h3 className="mt-1 text-xl font-bold text-slate-900">
                  Learning Dashboard
                </h3>
              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <SchoolOutlinedIcon fontSize="large" />
              </div>

            </div>

            {/* Learning Progress Card */}
            <div className="mt-7 rounded-2xl bg-blue-700 p-5 text-white sm:p-6">

              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold">
                  Your Learning Journey
                </p>

                <TrendingUpIcon />
              </div>

              <p className="mt-5 text-2xl font-bold sm:text-3xl">
                Keep Growing!
              </p>

              <p className="mt-2 text-sm leading-6 text-blue-100">
                Small steps today, big achievements tomorrow.
              </p>

              {/* Progress Bar */}
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-blue-500">
                <div className="h-full w-3/4 rounded-full bg-white" />
              </div>

            </div>

            {/* Technology Cards */}
            <div className="mt-7">

              <h4 className="font-bold text-slate-900">
                Explore Technologies
              </h4>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">

                {/* Web Development */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:-translate-y-1 hover:shadow-md sm:p-4">

                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                    <CodeIcon />
                  </div>

                  <h5 className="mt-3 font-bold text-slate-900">
                    Web Development
                  </h5>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    HTML, CSS, React
                  </p>

                </div>

                {/* Programming */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:-translate-y-1 hover:shadow-md sm:p-4">

                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 text-purple-700">
                    <AutoAwesomeIcon />
                  </div>

                  <h5 className="mt-3 font-bold text-slate-900">
                    Programming
                  </h5>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    JavaScript, Python
                  </p>

                </div>

              </div>
            </div>

            {/* Bottom Message */}
            <div className="mt-6 flex items-center gap-3 rounded-xl bg-green-50 p-4">

              <CheckCircleIcon className="shrink-0 text-green-600" />

              <p className="text-sm font-medium text-green-800">
                Your learning journey starts here!
              </p>

            </div>

          </div>

          {/* Floating Badge */}
          <div className="absolute -bottom-5 -left-2 rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-xl sm:-left-5">

            <p className="text-sm font-bold text-slate-900">
              Learn. Build. Grow.
            </p>

            <p className="text-xs text-slate-500">
              Start your journey today
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;
