
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

const benefits = [
  {
    id: 1,
    title: "Practical Learning",
    description:
      "Understand concepts through practical examples and hands-on projects.",
    icon: CodeOutlinedIcon,
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 2,
    title: "Beginner Friendly",
    description:
      "Start learning technology with clear explanations and structured topics.",
    icon: SchoolOutlinedIcon,
    color: "bg-purple-100 text-purple-700",
  },
  {
    id: 3,
    title: "Flexible Learning",
    description:
      "Explore courses and learn new skills at your own pace.",
    icon: LightbulbOutlinedIcon,
    color: "bg-amber-100 text-amber-700",
  },
  {
    id: 4,
    title: "Career Focused",
    description:
      "Develop technical knowledge and build skills for your career journey.",
    icon: TrendingUpOutlinedIcon,
    color: "bg-green-100 text-green-700",
  },
];

function AboutUs() {
  return (
    <>
      {/* About Section */}
      <section
        id="about"
        className="scroll-mt-24 bg-slate-50 px-5 py-20 sm:px-8 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Left Visual Content */}
          <div className="relative">

            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-800 p-8 text-white shadow-xl sm:p-12">

              {/* Background Decoration */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-white/10" />

              <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-white/10" />

              <div className="relative z-10">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
                  <SchoolOutlinedIcon sx={{ fontSize: 38 }} />
                </div>

                <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-blue-200">
                  Our Learning Approach
                </p>

                <h3 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
                  Learn Today.
                  <br />
                  Build Tomorrow.
                </h3>

                <p className="mt-5 max-w-md leading-7 text-blue-100">
                  Technology keeps growing, and so should your skills.
                  Explore new concepts, practice what you learn and
                  take small steps towards your goals.
                </p>

                {/* Learning Steps */}
                <div className="mt-10 space-y-5">

                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 font-bold">
                      01
                    </div>

                    <div>
                      <h4 className="font-bold">Learn Fundamentals</h4>
                      <p className="text-sm text-blue-200">
                        Build a strong foundation.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 font-bold">
                      02
                    </div>

                    <div>
                      <h4 className="font-bold">Practice & Build</h4>
                      <p className="text-sm text-blue-200">
                        Turn knowledge into projects.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 font-bold">
                      03
                    </div>

                    <div>
                      <h4 className="font-bold">Grow Your Skills</h4>
                      <p className="text-sm text-blue-200">
                        Keep improving every day.
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-xl border border-slate-100 bg-white px-5 py-4 shadow-xl sm:-right-5">

              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-100 text-green-700">
                <AutoAwesomeIcon />
              </div>

              <div>
                <p className="font-bold text-slate-900">
                  Learn. Build. Grow.
                </p>
                <p className="text-xs text-slate-500">
                  Your journey starts here.
                </p>
              </div>

            </div>

          </div>

          {/* Right Content */}
          <div>

            <span className="inline-block rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              ABOUT IT SOLUTION
            </span>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Empowering Your
              <span className="text-blue-700">
                {" "}Digital Learning Journey
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              IT Solution is an online learning platform designed
              to help students explore information technology
              and develop valuable technical skills.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              From web development and programming to data analytics
              and cybersecurity, our goal is to make learning
              technology accessible, structured and engaging.
            </p>

            {/* Key Points */}
            <div className="mt-8 space-y-4">

              <div className="flex items-start gap-3">
                <CheckCircleIcon className="mt-0.5 shrink-0 text-green-600" />

                <p className="text-slate-700">
                  Explore technology courses in one place.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircleIcon className="mt-0.5 shrink-0 text-green-600" />

                <p className="text-slate-700">
                  Learn important concepts step by step.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircleIcon className="mt-0.5 shrink-0 text-green-600" />

                <p className="text-slate-700">
                  Improve your skills through practical learning.
                </p>
              </div>

            </div>

            <a
              href="#courses"
              className="mt-9 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-800"
            >
              Explore Our Courses
              <TrendingUpOutlinedIcon />
            </a>

          </div>

        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:py-24">

        <div className="mx-auto max-w-7xl">

          {/* Heading */}
          <div className="mx-auto max-w-2xl text-center">

            <span className="inline-block rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              WHY CHOOSE US
            </span>

            <h2 className="mt-5 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Why Learn with
              <span className="text-blue-700"> IT Solution?</span>
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Discover a learning experience focused on
              developing your knowledge, building practical
              skills and supporting your growth.
            </p>

          </div>

          {/* Benefits Grid */}
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {benefits.map((benefit) => {
              const BenefitIcon = benefit.icon;

              return (
                <div
                  key={benefit.id}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                >

                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-xl ${benefit.color} transition duration-300 group-hover:scale-110`}
                  >
                    <BenefitIcon sx={{ fontSize: 30 }} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {benefit.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>
      </section>
    </>
  );
}

export default AboutUs;
