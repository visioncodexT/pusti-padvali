import { useState } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  PlayCircle,
} from 'lucide-react';
import { siteConfig, buildWhatsappUrl } from '../data/siteConfig';

const initialForm = {
  fullName: '',
  mobile: '',
  email: '',
  country: '',
  eventType: 'Haveli Sangeet Program',
  eventDate: '',
  eventLocation: '',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formatted = [
      'Namaste, I am contacting you through the Pusti Padvali website.',
      '',
      `Full Name: ${form.fullName}`,
      `Mobile Number: ${form.mobile}`,
      form.email ? `Email Address: ${form.email}` : null,
      form.country ? `Country: ${form.country}` : null,
      `Event Type: ${form.eventType}`,
      form.eventDate ? `Event Date: ${form.eventDate}` : null,
      form.eventLocation ? `Event Location: ${form.eventLocation}` : null,
      form.message ? `Message: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsappUrl(formatted), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <div className="bg-parchment">
      {/* Header */}
      <section className="bg-sandalwood/70 border-b border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-3">
          <p className="text-xs uppercase tracking-widest text-saffron font-semibold">
            Program Enquiries
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon">
            Contact & Booking
          </h1>
          <p className="text-base text-charcoal/85 max-w-3xl leading-relaxed">
            Reach out for Haveli Sangeet baithaks, Bhajan evenings, Kirtan programs, and
            temple utsavs in India & the United States.
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="border-b border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Info Cards */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl bg-sandalwood/70 border border-gold/25 p-5 space-y-2">
                <div className="flex items-center gap-2.5 text-maroon font-serif font-semibold">
                  <MessageCircle className="w-5 h-5 text-whatsapp shrink-0" aria-hidden="true" />
                  <span>WhatsApp Booking</span>
                </div>
                <p className="text-sm text-charcoal/80">
                  {siteConfig.whatsappNumber}
                </p>
                <a
                  href={buildWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-whatsapp hover:underline"
                >
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div className="rounded-2xl bg-sandalwood/70 border border-gold/25 p-5 space-y-2">
                <div className="flex items-center gap-2.5 text-maroon font-serif font-semibold">
                  <PlayCircle className="w-5 h-5 text-saffron shrink-0" aria-hidden="true" />
                  <span>Official YouTube Channel</span>
                </div>
                <p className="text-sm text-charcoal/80">{siteConfig.youtubeChannelName}</p>
                <a
                  href={siteConfig.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-saffron hover:underline"
                >
                  <span>Visit Channel</span>
                </a>
              </div>

              <div className="rounded-2xl bg-sandalwood/70 border border-gold/25 p-5 space-y-2">
                <div className="flex items-center gap-2.5 text-maroon font-serif font-semibold">
                  <MapPin className="w-5 h-5 text-saffron shrink-0" aria-hidden="true" />
                  <span>Locations</span>
                </div>
                <p className="text-sm text-charcoal/80">
                  <strong className="text-maroon">Heritage:</strong> {siteConfig.heritageLocation}
                </p>
                <p className="text-sm text-charcoal/80">
                  <strong className="text-maroon">Current Base:</strong> {siteConfig.currentLocation}
                </p>
              </div>

              <div className="rounded-2xl bg-sandalwood/70 border border-gold/25 p-5 space-y-1.5">
                <div className="flex items-center gap-2.5 text-maroon font-serif font-semibold">
                  <Mail className="w-5 h-5 text-saffron shrink-0" aria-hidden="true" />
                  <span>Email</span>
                </div>
                <p className="text-sm text-charcoal/80">
                  {siteConfig.email ? siteConfig.email : 'Available on request'}
                </p>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl bg-sandalwood/60 border border-gold/30 p-6 sm:p-8 space-y-5"
              >
                <h2 className="font-serif text-2xl font-semibold text-maroon">
                  Program Enquiry Form
                </h2>

                {submitted && (
                  <div className="rounded-xl bg-whatsapp/10 border border-whatsapp/30 p-4 flex items-start gap-3 text-sm text-charcoal">
                    <CheckCircle2 className="w-5 h-5 text-whatsapp shrink-0 mt-0.5" aria-hidden="true" />
                    <p>
                      Thank you. Your enquiry details have been prepared in WhatsApp. If
                      WhatsApp did not open automatically, please use the WhatsApp link on
                      this page.
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5 text-sm">
                    <span className="font-medium text-maroon">Full Name *</span>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-gold/35 bg-parchment px-3.5 py-2.5 text-charcoal focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </label>

                  <label className="block space-y-1.5 text-sm">
                    <span className="font-medium text-maroon">Mobile Number *</span>
                    <input
                      type="tel"
                      name="mobile"
                      required
                      value={form.mobile}
                      onChange={handleChange}
                      placeholder="+1 / +91 ..."
                      className="w-full rounded-xl border border-gold/35 bg-parchment px-3.5 py-2.5 text-charcoal focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </label>

                  <label className="block space-y-1.5 text-sm">
                    <span className="font-medium text-maroon">Email Address</span>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-gold/35 bg-parchment px-3.5 py-2.5 text-charcoal focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </label>

                  <label className="block space-y-1.5 text-sm">
                    <span className="font-medium text-maroon">Country</span>
                    <input
                      type="text"
                      name="country"
                      value={form.country}
                      onChange={handleChange}
                      placeholder="India / USA / Other"
                      className="w-full rounded-xl border border-gold/35 bg-parchment px-3.5 py-2.5 text-charcoal focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </label>

                  <label className="block space-y-1.5 text-sm">
                    <span className="font-medium text-maroon">Event Type</span>
                    <select
                      name="eventType"
                      value={form.eventType}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-gold/35 bg-parchment px-3.5 py-2.5 text-charcoal focus:outline-none focus:ring-2 focus:ring-saffron"
                    >
                      {siteConfig.eventCategories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block space-y-1.5 text-sm">
                    <span className="font-medium text-maroon">Event Date</span>
                    <input
                      type="date"
                      name="eventDate"
                      value={form.eventDate}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-gold/35 bg-parchment px-3.5 py-2.5 text-charcoal focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-maroon">Event Location</span>
                  <input
                    type="text"
                    name="eventLocation"
                    value={form.eventLocation}
                    onChange={handleChange}
                    placeholder="City, Temple, or Venue"
                    className="w-full rounded-xl border border-gold/35 bg-parchment px-3.5 py-2.5 text-charcoal focus:outline-none focus:ring-2 focus:ring-saffron"
                  />
                </label>

                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-maroon">Message</span>
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share details about your program, utsav, or satsang..."
                    className="w-full rounded-xl border border-gold/35 bg-parchment px-3.5 py-2.5 text-charcoal focus:outline-none focus:ring-2 focus:ring-saffron"
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-whatsapp text-white text-sm font-medium hover:opacity-95 transition-opacity"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Enquiry via WhatsApp</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
