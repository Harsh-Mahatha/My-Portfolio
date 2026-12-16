import CircuitTrailWrapper from "../atoms/CircuitTrailWrapper";
import useContactForm from "../../hooks/useContactForm";

export default function ContactForm() {
  const { form, loading, status, handleChange, handleSubmit } = useContactForm();

  return (
    <CircuitTrailWrapper>
      <div className="bg-gray-800/30 p-8 h-full">
        <h3 className="text-xl font-bold text-white mb-6">
          Send a Message
        </h3>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <div className="block text-gray-300 text-sm mb-2">Name</div>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:border-blue-500 focus:outline-none transition-colors"
              placeholder="Your name"
              required
            />
          </div>
          <div>
            <div className="block text-gray-300 text-sm mb-2">Email</div>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:border-blue-500 focus:outline-none transition-colors"
              placeholder="Your email"
              required
            />
          </div>
          <div>
            <div className="block text-gray-300 text-sm mb-2">
              Subject
            </div>
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:border-blue-500 focus:outline-none transition-colors"
              placeholder="Project collaboration"
              required
            />
          </div>
          <div>
            <div className="block text-gray-300 text-sm mb-2">
              Message
            </div>
            <textarea
              rows="4"
              name="message"
              value={form.message}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:border-blue-500 focus:outline-none transition-colors resize-none"
              placeholder="Tell me about your project..."
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
          {status && (
            <div
              className={`text-center mt-2 font-semibold ${status.includes("success") ? "text-green-400" : "text-red-400"}`}
            >
              {status}
            </div>
          )}
        </form>
      </div>
    </CircuitTrailWrapper>
  );
}
