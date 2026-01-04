import React from "react";
import {
  Dumbbell, // Alternative for Yoga
  Mail,
  Phone,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  BookOpen,
  Users,
  Sparkles,
  Heart,
  Shield,
  ExternalLink,
  MapPin,
  Clock,
  Award,
  MessageCircle,
  HelpCircle,
  Calendar,
  FileText,
  Video,
  GraduationCap,
  Send,
  ChevronRight,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-green-800 via-emerald-800 to-teal-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">ZenFlow</span>
            </div>
            <p className="text-green-200 text-sm">
              Transform your yoga practice with expert guidance and join our
              supportive community.
            </p>
            <div className="flex gap-4 pt-4">
              <a
                href="#"
                className="text-green-300 hover:text-white transition-colors hover:scale-110 transform duration-200"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-green-300 hover:text-white transition-colors hover:scale-110 transform duration-200"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-green-300 hover:text-white transition-colors hover:scale-110 transform duration-200"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-green-300 hover:text-white transition-colors hover:scale-110 transform duration-200"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <ExternalLink className="w-4 h-4" />
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="/courses"
                  className="text-green-200 hover:text-white transition-colors flex items-center gap-2 group"
                >
                  <Sparkles className="w-3 h-3 group-hover:scale-110 transition-transform" />
                  <span>All Courses</span>
                  <ChevronRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="text-green-200 hover:text-white transition-colors flex items-center gap-2 group"
                >
                  <Heart className="w-3 h-3 group-hover:scale-110 transition-transform" />
                  <span>About Us</span>
                  <ChevronRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href="/community"
                  className="text-green-200 hover:text-white transition-colors flex items-center gap-2 group"
                >
                  <Users className="w-3 h-3 group-hover:scale-110 transition-transform" />
                  <span>Community</span>
                  <ChevronRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href="/feed"
                  className="text-green-200 hover:text-white transition-colors flex items-center gap-2 group"
                >
                  <BookOpen className="w-3 h-3 group-hover:scale-110 transition-transform" />
                  <span>Daily Wisdom</span>
                  <ChevronRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href="/signup"
                  className="text-green-200 hover:text-white transition-colors flex items-center gap-2 group"
                >
                  <Award className="w-3 h-3 group-hover:scale-110 transition-transform" />
                  <span>Join Free</span>
                  <ChevronRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Resources
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-green-200 hover:text-white transition-colors flex items-center gap-2"
                >
                  <FileText className="w-3 h-3" />
                  Blog & Articles
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-green-200 hover:text-white transition-colors flex items-center gap-2"
                >
                  <Video className="w-3 h-3" />
                  Yoga Tutorials
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-green-200 hover:text-white transition-colors flex items-center gap-2"
                >
                  <MessageCircle className="w-3 h-3" />
                  Meditation Guides
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-green-200 hover:text-white transition-colors flex items-center gap-2"
                >
                  <Calendar className="w-3 h-3" />
                  Free Workshops
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-green-200 hover:text-white transition-colors flex items-center gap-2"
                >
                  <GraduationCap className="w-3 h-3" />
                  Teacher Training
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Stay Updated
            </h3>
            <p className="text-green-200 text-sm">
              Subscribe to receive yoga tips and wellness insights
            </p>
            <div className="space-y-3">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-green-300" />
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-green-300/30 text-white placeholder-green-300 focus:outline-none focus:border-green-400"
                />
              </div>
              <button className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />
                Subscribe
              </button>
            </div>
            <div className="pt-4 text-sm text-green-200 space-y-2">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>contact@zenflow.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+1 (800) YOGA-NOW</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-green-700/50 my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-green-300 text-sm flex items-center gap-2">
            <Shield className="w-4 h-4" />© {new Date().getFullYear()} ZenFlow
            Yoga. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm text-green-300">
            <a
              href="#"
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <Shield className="w-3 h-3" />
              Privacy Policy
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <FileText className="w-3 h-3" />
              Terms of Service
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <HelpCircle className="w-3 h-3" />
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
