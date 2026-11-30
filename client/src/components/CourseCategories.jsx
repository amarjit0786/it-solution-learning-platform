
import CodeIcon from "@mui/icons-material/Code";
import TerminalIcon from "@mui/icons-material/Terminal";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import QueryStatsIcon from "@mui/icons-material/QueryStats";
import SecurityIcon from "@mui/icons-material/Security";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const categories = [
  {
    id: 1,
    title: "Web Development",
    description: "Build modern and responsive websites using the latest technologies.",
    courses: 2,
    icon: CodeIcon,
    color: "bg-blue-100 text-blue-700",
    hover: "group-hover:bg-blue-700",
  },
  {
    id: 2,
    title: "Programming",
    description: "Learn programming languages and improve your coding skills.",
    courses: 1,
    icon: TerminalIcon,
    color: "bg-purple-100 text-purple-700",
    hover: "group-hover:bg-purple-700",
  },
  {
    id: 3,
    title: "UI/UX Design",
    description: "Create beautiful and user-friendly digital experiences.",
    courses: 1,
    icon: DesignServicesIcon,
    color: "bg-pink-100 text-pink-700",
    hover: "group-hover:bg-pink-700",
  },
  {
    id: 4,
    title: "Data Analytics",
    description: "Discover insights and make better decisions using data.",
    courses: 1,
    icon: QueryStatsIcon,
    color: "bg-cyan-100 text-cyan-700",
    hover: "group-hover:bg-cyan-700",
  },
  {
    id: 5,
    title: "Cyber Security",
    description: "Understand digital security and protect information systems.",
    courses: 1,
    icon: SecurityIcon,
    color: "bg-orange-100 text-orange-700",
    hover: "group-hover:bg-orange-700",
  },
];

function CourseCategories() {
  return (
    <section
      id="categories"
      className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="text-center">

          <span className="inline-block rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            COURSE CATEGORIES
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Explore by
            <span className="text-blue-700"> Categories</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Choose your area of interest and discover courses
            that help you develop valuable skills for your career.
          </p>

        </div>

        {/* Categories Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {categories.map((category) => {
            const CategoryIcon = category.icon;

            return (
              <a
                key={category.id}
                href="#courses"
                className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >

                {/* Icon and Course Count */}
                <div className="flex items-center justify-between">

                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-xl transition duration-300 ${category.color} ${category.hover} group-hover:text-white`}
                  >
                    <CategoryIcon sx={{ fontSize: 30 }} />
                  </div>

                  <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                    {category.courses}{" "}
                    {category.courses === 1 ? "Course" : "Courses"}
                  </span>

                </div>

                {/* Category Information */}
                <h3 className="mt-6 text-xl font-bold text-slate-900 transition group-hover:text-blue-700">
                  {category.title}
                </h3>

                <p className="mt-3 min-h-14 text-sm leading-6 text-slate-600">
                  {category.description}
                </p>

                {/* Explore Link */}
                <div className="mt-6 flex items-center gap-2 font-semibold text-blue-700">
                  Explore Courses

                  <ArrowForwardIcon
                    fontSize="small"
                    className="transition duration-300 group-hover:translate-x-2"
                  />
                </div>

              </a>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default CourseCategories;
