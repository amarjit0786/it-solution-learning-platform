
const testimonials = [
  {
    id: 1,
    name: "Demo Student 01",
    role: "Web Development Learner",
    course: "Frontend Web Development",
    initials: "DS",
    color: "bg-blue-100 text-blue-700",
    rating: 5,
    review:
      "The course structure is easy to understand. The learning approach makes it easier to understand important web development concepts.",
  },
  {
    id: 2,
    name: "Demo Student 02",
    role: "Programming Learner",
    course: "Python Programming",
    initials: "DS",
    color: "bg-purple-100 text-purple-700",
    rating: 5,
    review:
      "I like the organized learning approach. It helps beginners understand programming fundamentals step by step.",
  },
  {
    id: 3,
    name: "Demo Student 03",
    role: "Full Stack Learner",
    course: "MERN Stack Development",
    initials: "DS",
    color: "bg-green-100 text-green-700",
    rating: 5,
    review:
      "Learning full stack development becomes easier when frontend and backend concepts are explained in a structured way.",
  },
];

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-24 bg-slate-50 px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">

          <span className="inline-block rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            STUDENT FEEDBACK
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-slate-900 sm:text-4xl lg:text-5xl">
            What Students
            <span className="text-blue-700">
              {" "}Say About Us
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            Discover how a structured learning experience
            can help students develop their technical skills
            and move towards their goals.
          </p>

          <p className="mt-3 text-xs font-medium text-slate-400">
            Demo testimonials for website preview
          </p>

        </div>

        {/* Testimonial Cards */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">

          {testimonials.map((item) => (
            <article
              key={item.id}
              className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              {/* Quote Icon */}
              <div className="flex items-center justify-between">

                <div className="text-5xl font-serif leading-none text-blue-200">
                  “
                </div>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                  Demo Review
                </span>

              </div>

              {/* Rating */}
              <div
                className="mt-4 flex gap-1 text-xl text-amber-400"
                aria-label={`${item.rating} out of 5 stars`}
              >
                {"★".repeat(item.rating)}
                <span className="sr-only">
                  {item.rating} out of 5 stars
                </span>
              </div>

              {/* Review */}
              <p className="mt-5 min-h-32 text-sm leading-7 text-slate-600">
                "{item.review}"
              </p>

              {/* Course */}
              <div className="mt-5 rounded-lg bg-slate-50 px-4 py-3">
                <p className="text-xs text-slate-500">
                  Course
                </p>

                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {item.course}
                </p>
              </div>

              {/* Student Information */}
              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">

                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-bold ${item.color}`}
                >
                  {item.initials}
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    {item.role}
                  </p>
                </div>

              </div>

            </article>
          ))}

        </div>

        {/* Bottom Message */}
        <div className="mt-14 text-center">

          <h3 className="text-xl font-bold text-slate-900">
            Start Your Learning Journey Today!
          </h3>

          <a
            href="#courses"
            className="mt-5 inline-flex items-center justify-center rounded-xl bg-blue-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-800"
          >
            Explore Courses
          </a>

        </div>

      </div>
    </section>
  );
}

export default Testimonials;
