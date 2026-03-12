import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-[#fdfbf7] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-[#2d241e] mb-6">Contact Us</h1>
          <p className="text-[#6b5a4e] max-w-2xl mx-auto text-lg">
            Have a question, feedback, or just want to say hi? We'd love to hear from you.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2 space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#e6dfd8]">
              <h2 className="text-2xl font-bold text-[#2d241e] mb-6">Get in Touch</h2>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium text-[#6b5a4e] mb-1">Name</label>
                  <input type="text" className="w-full border border-[#e6dfd8] rounded-lg px-4 py-2 focus:outline-none focus:border-[#f97316]" placeholder="Your Name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#6b5a4e] mb-1">Email</label>
                  <input type="email" className="w-full border border-[#e6dfd8] rounded-lg px-4 py-2 focus:outline-none focus:border-[#f97316]" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#6b5a4e] mb-1">Message</label>
                  <textarea rows={5} className="w-full border border-[#e6dfd8] rounded-lg px-4 py-2 focus:outline-none focus:border-[#f97316]" placeholder="How can we help you?"></textarea>
                </div>
                <button type="submit" className="bg-[#f97316] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#ea580c] transition-colors w-full">
                  Send Message
                </button>
              </form>
            </div>
          </div>

          <div className="lg:w-1/2 space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#e6dfd8] flex items-start gap-4">
              <div className="bg-orange-50 p-3 rounded-full text-[#f97316]">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#2d241e] mb-2">Head Office</h3>
                <p className="text-[#6b5a4e]">123 Donut Street, Sweet City<br />Food District, 10110</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#e6dfd8] flex items-start gap-4">
              <div className="bg-orange-50 p-3 rounded-full text-[#f97316]">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#2d241e] mb-2">Phone</h3>
                <p className="text-[#6b5a4e]">+1 (555) 123-4567<br />Mon-Fri, 9am-6pm</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#e6dfd8] flex items-start gap-4">
              <div className="bg-orange-50 p-3 rounded-full text-[#f97316]">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#2d241e] mb-2">Email</h3>
                <p className="text-[#6b5a4e]">hello@jcodonuts.example.com<br />support@jcodonuts.example.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
