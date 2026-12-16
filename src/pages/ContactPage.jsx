import ContactForm from "../components/organisms/ContactForm";
import { Mail, MapPin, Linkedin, ChevronRight } from "lucide-react";
import BackgroundOrbs from "../components/atoms/BackgroundOrbs";
import CircuitTrailWrapper from "../components/atoms/CircuitTrailWrapper";

const ContactPage = () => {
  return (
    <div className="relative min-h-screen pt-24 pb-16 overflow-hidden">
      <BackgroundOrbs />
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Get In Touch
          </h1>
          <p className="text-xl text-gray-300">
            Let's collaborate and bring innovative web concepts to life!
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <CircuitTrailWrapper>
              <div className="p-8 bg-gray-800/30">
                <h2 className="text-2xl font-bold text-white mb-6">
                  Contact Information
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-gray-800/50 rounded-lg border border-gray-700/50">
                    <Mail className="text-blue-400" size={24} />
                    <div>
                      <div className="text-gray-400 text-sm">Email</div>
                      <div className="text-white">
                        harshmahatha1847@gmail.com
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-gray-800/50 rounded-lg border border-gray-700/50">
                    <MapPin className="text-purple-400" size={24} />
                    <div>
                      <div className="text-gray-400 text-sm">Location</div>
                      <div className="text-white">New Delhi, India</div>
                    </div>
                  </div>
                  <a
                    href="https://www.linkedin.com/in/harshmahatha/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-gray-800/50 rounded-lg border border-gray-700/50 hover:bg-gray-700/60 transition"
                  >
                    <Linkedin className="text-blue-500" size={24} />
                    <div>
                      <div className="text-gray-400 text-sm">LinkedIn</div>
                      <div className="text-white">Harsh Mahatha</div>
                    </div>
                  </a>
                </div>
              </div>
            </CircuitTrailWrapper>
            <CircuitTrailWrapper>
              <div className="p-8 bg-gray-800/30">
                <h2 className="text-2xl font-bold text-white mb-6">
                  What I'm Looking For
                </h2>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-gray-300">
                    <ChevronRight className="text-blue-400" size={16} />
                    Web Development Opportunities
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <ChevronRight className="text-blue-400" size={16} />
                    Creative Team Collaborations
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <ChevronRight className="text-blue-400" size={16} />
                    Animated UI/UX Projects
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <ChevronRight className="text-blue-400" size={16} />
                    Agentic Coding Roles
                  </div>
                </div>
              </div>
            </CircuitTrailWrapper>
          </div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
