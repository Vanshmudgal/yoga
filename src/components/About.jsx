import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const AboutPage = () => {
  const team = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      role: "Founder & Lead Instructor",
      experience: "15+ years",
      specialty: "Hatha & Vinyasa Yoga",
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "Certified yoga instructor with a PhD in Wellness Studies. Passionate about making yoga accessible to everyone.",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Senior Instructor",
      experience: "12+ years",
      specialty: "Advanced Vinyasa & Meditation",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "Former professional athlete turned yoga instructor, specializing in strength-building and flexibility.",
    },
    {
      id: 3,
      name: "Dr. Lisa Park",
      role: "Meditation Specialist",
      experience: "10+ years",
      specialty: "Mindfulness & Stress Relief",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "Clinical psychologist and certified meditation teacher, helping thousands find inner peace and balance.",
    },
  ];

  const values = [
    {
      icon: "🧘‍♀️",
      title: "Mindful Practice",
      description:
        "We believe yoga is more than physical exercise - it's a journey of self-discovery and mindful living.",
    },
    {
      icon: "🤝",
      title: "Inclusive Community",
      description:
        "Everyone is welcome here, regardless of experience level, body type, or background. Yoga is for everybody.",
    },
    {
      icon: "🌱",
      title: "Continuous Growth",
      description:
        "We're committed to constant learning and improvement, both for ourselves and our students.",
    },
    {
      icon: "💚",
      title: "Holistic Wellness",
      description:
        "We focus on the complete well-being of our students - physical, mental, and spiritual health.",
    },
  ];

  const milestones = [
    {
      year: "2018",
      event: "ZenFlow Founded",
      description:
        "Started with a simple blog sharing yoga tips and techniques",
    },
    {
      year: "2019",
      event: "First Online Course",
      description: "Launched our beginner-friendly yoga fundamentals program",
    },
    {
      year: "2020",
      event: "Community Launch",
      description: "Built a global community of 5,000+ yoga enthusiasts",
    },
    {
      year: "2021",
      event: "Expert Team",
      description: "Assembled world-class instructors and wellness experts",
    },
    {
      year: "2022",
      event: "100K Students",
      description: "Reached milestone of 100,000+ students worldwide",
    },
    {
      year: "2023",
      event: "Mobile App",
      description: "Launched iOS and Android apps for on-the-go practice",
    },
    {
      year: "2024",
      event: "Global Recognition",
      description: "Awarded 'Best Online Yoga Platform' by Wellness Magazine",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section - Fixed padding issue */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-green-500 rounded-full -mr-32 -mt-32 opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500 rounded-full -ml-48 mb-32 opacity-20"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Our Mission is Your
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-200 to-emerald-200">
                  Wellness Journey
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-green-100 mb-8 leading-relaxed">
                Founded in 2018, ZenFlow has grown from a simple blog to a
                comprehensive wellness platform, helping millions discover the
                transformative power of yoga and mindfulness.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-white text-green-700 font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                  Meet Our Team
                </button>
                <button className="px-8 py-4 bg-green-600/30 backdrop-blur-sm text-white font-bold text-lg rounded-2xl border-2 border-green-400/50 hover:bg-green-600/50 transition-all duration-300">
                  Our Story
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Yoga Practice"
                  className="rounded-3xl shadow-2xl w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl z-20">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">12M+</div>
                  <div className="text-gray-600 font-medium">
                    Lives Transformed
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-emerald-500 rounded-full opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These principles guide everything we do and help us create
              meaningful experiences for our community
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="text-5xl mb-6">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
              Meet Our Expert Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Learn from certified professionals who are passionate about
              sharing their knowledge and experience
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member) => (
              <div
                key={member.id}
                className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative inline-block mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-white"
                  />
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {member.experience.split("+")[0]}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {member.name}
                </h3>
                <div className="text-green-600 font-semibold mb-3">
                  {member.role}
                </div>
                <div className="mb-4">
                  <span className="bg-white text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                    {member.specialty}
                  </span>
                </div>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {member.bio}
                </p>
                <button className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300">
                  View Profile
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600">
              From humble beginnings to a global wellness platform
            </p>
          </div>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-green-300 to-emerald-300 h-full"></div>

            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className={`bg-white rounded-2xl p-6 shadow-lg max-w-md w-full ${
                    index % 2 === 0 ? "mr-12 lg:mr-16" : "ml-12 lg:ml-16"
                  } hover:shadow-xl transition-shadow duration-300`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <div className="text-green-600 font-bold text-lg">
                      {milestone.year}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {milestone.event}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-green-500 rounded-full border-4 border-white shadow-lg"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Our Impact
            </h2>
            <p className="text-xl text-green-100">
              Making wellness accessible to millions worldwide
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="group transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl lg:text-5xl font-bold text-white mb-3">
                12M+
              </div>
              <div className="text-lg text-green-100 font-medium">
                Lives Transformed
              </div>
              <div className="mt-4 h-1 w-16 bg-green-300 mx-auto rounded-full group-hover:w-24 transition-all duration-300"></div>
            </div>
            <div className="group transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl lg:text-5xl font-bold text-white mb-3">
                180+
              </div>
              <div className="text-lg text-green-100 font-medium">
                Countries Reached
              </div>
              <div className="mt-4 h-1 w-16 bg-green-300 mx-auto rounded-full group-hover:w-24 transition-all duration-300"></div>
            </div>
            <div className="group transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl lg:text-5xl font-bold text-white mb-3">
                2,400+
              </div>
              <div className="text-lg text-green-100 font-medium">
                Expert Articles
              </div>
              <div className="mt-4 h-1 w-16 bg-green-300 mx-auto rounded-full group-hover:w-24 transition-all duration-300"></div>
            </div>
            <div className="group transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl lg:text-5xl font-bold text-white mb-3">
                50+
              </div>
              <div className="text-lg text-green-100 font-medium">
                Awards Won
              </div>
              <div className="mt-4 h-1 w-16 bg-green-300 mx-auto rounded-full group-hover:w-24 transition-all duration-300"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <Footer />
    </div>
  );
};

export default AboutPage;
