
import { useState } from "react";

import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import MessageOutlinedIcon from "@mui/icons-material/MessageOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    // Frontend form validation demo
    setSubmitted(true);

    // Clear form fields
    event.currentTarget.reset();
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">

          <span className="inline-block rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            GET IN TOUCH
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-slate-900 sm:text-4xl lg:text-5xl">
            We'd Love to
            <span className="text-blue-700"> Hear From You</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            Have questions about our courses or learning platform?
            Send us a message and let us know how we can help.
          </p>

        </div>

        {/* Contact Content */}
        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Left Information */}
          <div className="flex flex-col justify-center">

            <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Let's Start a Conversation
            </h3>

            <p className="mt-4 max-w-lg leading-7 text-slate-600">
              Whether you need help choosing a course or want
              to know more about IT Solution, we're here to help.
            </p>

            {/* Contact Information Cards */}
            <div className="mt-9 space-y-5">

              <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-5 transition hover:shadow-md">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <EmailOutlinedIcon />
                </div>

                <div>
                  <h4 className="font-bold text-slate-900">
                    Course Enquiries
                  </h4>

                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Have questions about course details and
                    learning programs?
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-5 transition hover:shadow-md">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <SupportAgentOutlinedIcon />
                </div>

                <div>
                  <h4 className="font-bold text-slate-900">
                    Learning Support
                  </h4>

                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Need assistance with your learning journey?
                    Contact our support team.
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-5 transition hover:shadow-md">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700">
                  <MessageOutlinedIcon />
                </div>

                <div>
                  <h4 className="font-bold text-slate-900">
                    General Questions
                  </h4>

                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Share your feedback, suggestions or questions
                    about our platform.
                  </p>
                </div>

              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-lg sm:p-9">

            <h3 className="text-2xl font-bold text-slate-900">
              Send Us a Message
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Fill in the form below.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-7 space-y-5"
            >

              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Full Name
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  required
                  minLength={2}
                  autoComplete="name"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email Address
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  required
                  autoComplete="email"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Enter message subject"
                  required
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  required
                  minLength={10}
                  className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Success Message */}
              {submitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800"
                >
                  Form validation successful! Backend integration
                  is coming soon. Your message has not been sent.
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-800"
              >
                Send Message
                <SendOutlinedIcon fontSize="small" />
              </button>

            </form>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
