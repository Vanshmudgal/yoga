import React from 'react';
import { useNavigate } from 'react-router-dom';

const CoursesCTA = () => {
  const navigate = useNavigate();

  const features = [
    { title: "7-Day Trial", description: "Try any course free for 7 days" },
    { title: "30-Day Guarantee", description: "Full refund if not satisfied" },
    { title: "Certificate", description: "Get certified upon completion" },
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-green-500/20 rounded-full -ml-32 -mt-32"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/20 rounded-full -mr-48 mb-24"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
          Ready to Start Your Journey?
        </h2>
        <p className="text-xl text-green-100 mb-10 max-w-2xl mx-auto">
          Join thousands of students and transform your practice with our
          expert-led courses
        </p>

        <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-10">
          {features.map((feature, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white border border-white/20">
              <div className="text-3xl font-bold mb-2">{feature.title}</div>
              <div className="text-green-100">{feature.description}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-12 py-4 bg-white text-green-700 font-bold text-xl rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            Browse All Courses
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="px-12 py-4 bg-green-600/30 backdrop-blur-sm text-white font-bold text-xl rounded-2xl border-2 border-green-300/50 hover:bg-green-600/50 transition-all duration-300"
          >
            Create Free Account
          </button>
        </div>
      </div>
    </section>
  );
};

export default CoursesCTA;