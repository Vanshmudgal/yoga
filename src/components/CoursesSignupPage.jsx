import React, { useState } from "react";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

const CoursesSignUpPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    experienceLevel: "",
    goals: [],
    healthConcerns: "",
    preferredSchedule: "",
    message: "",
    agreeTerms: false,
    agreeNewsletter: false,
  });

  const course = {
    title: "Complete Yoga Fundamentals",
    instructor: "Sarah Johnson",
    level: "Beginner",
    duration: "6 weeks",
    lessons: 24,
    description:
      "Master the foundation of yoga with proper alignment, breathing techniques, and basic poses.",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: [
      "Lifetime Access",
      "Certificate",
      "24/7 Support",
      "Downloadable Materials",
    ],
    scheduleOptions: [
      "Morning (6-9 AM)",
      "Afternoon (12-3 PM)",
      "Evening (6-9 PM)",
      "Weekends",
      "Flexible timing",
    ],
  };

  const experienceLevels = [
    { id: "beginner", label: "Beginner", description: "New to yoga" },
    {
      id: "intermediate",
      label: "Intermediate",
      description: "Some experience",
    },
    { id: "advanced", label: "Advanced", description: "Regular practitioner" },
  ];

  const goals = [
    { id: "flexibility", label: "Improve Flexibility" },
    { id: "stress", label: "Reduce Stress & Anxiety" },
    { id: "strength", label: "Build Strength" },
    { id: "mindfulness", label: "Mindfulness & Meditation" },
    { id: "posture", label: "Better Posture" },
    { id: "energy", label: "Increase Energy" },
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleGoalToggle = (goalId) => {
    setFormData((prev) => ({
      ...prev,
      goals: prev.goals.includes(goalId)
        ? prev.goals.filter((id) => id !== goalId)
        : [...prev.goals, goalId],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Enquiry submitted:", formData);
    alert(
      "Thank you for your enquiry! Our team will contact you within 24 hours."
    );
    navigate("/courses");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-0 left-0 w-64 h-64 bg-green-500/20 rounded-full -ml-32 -mt-32"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/20 rounded-full -mr-48 mb-24"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Enquire About
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-200 to-emerald-200 mt-2">
                {course.title}
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-green-100 mb-6 max-w-3xl mx-auto leading-relaxed">
              Start your yoga journey today. Our team will guide you through the
              enrollment process.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Course Info Sidebar */}
          <div className="space-y-8">
            {/* Course Card */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-2xl">
              <div className="relative h-48">
                <img
                  src={course.image}
                  alt={course.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs font-bold rounded-full shadow-lg">
                    {course.level.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  {course.title}
                </h2>
                <p className="text-gray-600 mb-6">{course.description}</p>

                {/* Course Details */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <svg
                      className="w-5 h-5 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="font-semibold text-gray-800">
                      {course.duration} Program
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <svg
                      className="w-5 h-5 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="font-semibold text-gray-800">
                      Instructor: {course.instructor}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="font-semibold text-gray-800">
                      {course.lessons} Video Lessons
                    </span>
                  </div>
                </div>

                {/* Features */}
                <div className="grid grid-cols-2 gap-3">
                  {course.features.map((feature, index) => (
                    <div
                      key={index}
                      className="text-center p-3 bg-green-50 rounded-xl"
                    >
                      <div className="text-green-700 font-semibold text-sm">
                        {feature}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* What Happens Next */}
            <div className="bg-white rounded-3xl p-6 shadow-xl">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                Next Steps After Enquiry
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 font-bold">1</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">
                      Submit Enquiry
                    </div>
                    <div className="text-sm text-gray-600">
                      Complete this form
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 font-bold">2</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">
                      Personal Call
                    </div>
                    <div className="text-sm text-gray-600">
                      We'll discuss your goals
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 font-bold">3</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">
                      Begin Journey
                    </div>
                    <div className="text-sm text-gray-600">
                      Start your yoga practice
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Support */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-6 text-white">
              <h3 className="text-lg font-bold mb-4">
                Need Immediate Assistance?
              </h3>
              <p className="text-green-100 mb-4 text-sm">
                Our enrollment specialists are here to help you.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  <span className="text-sm">Call: 1-800-YOGA-NOW</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <span className="text-sm">Email: support@zenflow.com</span>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div>
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6 text-white">
                <h2 className="text-2xl font-bold mb-2">Course Enquiry Form</h2>
                <p className="text-green-100">
                  Please fill in your details below
                </p>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-8">
                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-4">
                    Personal Information
                  </h3>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                        placeholder="Enter your first name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                        placeholder="Enter your last name"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                        placeholder="(123) 456-7890"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Country *
                    </label>
                    <select
                      name="country"
                      required
                      value={formData.country}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 bg-white"
                    >
                      <option value="">Select your country</option>
                      <option value="us">United States</option>
                      <option value="ca">Canada</option>
                      <option value="uk">United Kingdom</option>
                      <option value="au">Australia</option>
                      <option value="in">India</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Yoga Experience */}
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-4">
                    Yoga Experience
                  </h3>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      What is your current experience level? *
                    </label>
                    <div className="grid md:grid-cols-3 gap-3">
                      {experienceLevels.map((level) => (
                        <button
                          key={level.id}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({
                              ...prev,
                              experienceLevel: level.id,
                            }))
                          }
                          className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                            formData.experienceLevel === level.id
                              ? "border-green-500 bg-green-50"
                              : "border-gray-200 hover:border-green-300 hover:bg-green-50/50"
                          }`}
                        >
                          <div className="font-semibold text-gray-800 mb-1">
                            {level.label}
                          </div>
                          <div className="text-sm text-gray-600">
                            {level.description}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      What are your main goals? *
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {goals.map((goal) => (
                        <button
                          key={goal.id}
                          type="button"
                          onClick={() => handleGoalToggle(goal.id)}
                          className={`p-3 rounded-xl border transition-all duration-300 text-sm ${
                            formData.goals.includes(goal.id)
                              ? "border-green-500 bg-green-50 text-green-700 font-semibold"
                              : "border-gray-200 text-gray-700 hover:border-green-300 hover:bg-green-50/50"
                          }`}
                        >
                          {goal.label}
                        </button>
                      ))}
                    </div>
                    <div className="text-xs text-gray-500 mt-2">
                      Select all that apply
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-4">
                    Additional Information
                  </h3>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Schedule *
                    </label>
                    <select
                      name="preferredSchedule"
                      required
                      value={formData.preferredSchedule}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 bg-white"
                    >
                      <option value="">Select preferred time</option>
                      {course.scheduleOptions.map((option, index) => (
                        <option key={index} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Any health concerns or special requirements?
                    </label>
                    <textarea
                      name="healthConcerns"
                      value={formData.healthConcerns}
                      onChange={handleInputChange}
                      rows="2"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                      placeholder="Please mention any relevant information..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Additional message or questions
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="3"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                      placeholder="Any specific questions or additional information..."
                    />
                  </div>
                </div>

                {/* Terms & Submission */}
                <div className="space-y-4">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleInputChange}
                      className="mt-1 w-5 h-5 text-green-600 rounded focus:ring-green-500"
                      required
                    />
                    <span className="text-sm text-gray-700">
                      I agree to the{" "}
                      <a
                        href="#"
                        className="text-green-600 hover:text-green-700 font-medium"
                      >
                        Terms of Service
                      </a>{" "}
                      and{" "}
                      <a
                        href="#"
                        className="text-green-600 hover:text-green-700 font-medium"
                      >
                        Privacy Policy
                      </a>{" "}
                      *
                    </span>
                  </label>

                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      name="agreeNewsletter"
                      checked={formData.agreeNewsletter}
                      onChange={handleInputChange}
                      className="mt-1 w-5 h-5 text-green-600 rounded focus:ring-green-500"
                    />
                    <span className="text-sm text-gray-700">
                      Yes, I'd like to receive yoga tips and updates via email
                    </span>
                  </label>
                </div>

                {/* Submit Button */}
                <div className="pt-6 border-t border-gray-100">
                  <button
                    type="submit"
                    disabled={!formData.agreeTerms}
                    className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
                      formData.agreeTerms
                        ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-xl hover:shadow-2xl hover:from-green-600 hover:to-emerald-700 transform hover:-translate-y-1"
                        : "bg-gray-200 text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    Submit Enquiry
                  </button>
                  <p className="text-center text-sm text-gray-500 mt-4">
                    We'll contact you within 24 hours to discuss next steps
                  </p>
                </div>
              </form>
            </div>

            {/* Response Time Info */}
            <div className="mt-6 bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-center gap-3 text-sm text-gray-600">
                <svg
                  className="w-5 h-5 text-green-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>
                  Typical response time: <strong>Within 24 hours</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <section className="py-12 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            Ready to Begin Your Yoga Journey?
          </h2>
          <p className="text-lg text-green-100 mb-6">
            Submit your enquiry and take the first step towards transformation
          </p>
          <button
            onClick={() =>
              document
                .querySelector("form")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-8 py-3 bg-white text-green-700 font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
          >
            Complete Form Above
          </button>
        </div>
      </section>
    </div>
  );
};

export default CoursesSignUpPage;
