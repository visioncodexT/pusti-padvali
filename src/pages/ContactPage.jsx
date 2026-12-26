import { useState } from 'react';
import {
  MessageCircle,
  PlayCircle,
  MapPin,
  Sparkles,
  Send,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const EVENT_TYPES = [
  'Temple Utsav',
  'Haveli Sangeet Concert',
  'Private Devotional Gathering',
  'Workshop',
  'Other',
];

export function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    contactInfo: '',
    location: 'USA',
    eventType: 'Temple Utsav',
    preferredDate: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const lines = [
      `Jai Shri Krishna! Program Enquiry for ${siteConfig.artistName} (${siteConfig.siteName})`,
      '',
      `Name: ${formData.fullName}`,
      `Email / Phone: ${formData.contactInfo}`,
      `Location: ${formData.location}`,
      `Event Type: ${formData.eventType}`,
      formData.preferredDate
        ? `Preferred Date: ${formData.preferredDate}`
        : null,
      formData.message ? `Message: ${formData.message}` : null,
    ].filter(Boolean);

    const encodedText = encodeURIComponent(lines.join('\n'));
    const whatsappLink = `${siteConfig.contact.whatsappUrl}?text=${encodedText}`;
    window.open(whatsappLink, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full">
      {/* Page Header / Banner */}
      <section className="bg-sandalwood/70 border-b border-gold/25 py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-gold font-semibold">
            CONNECT &amp; BOOKINGS
          </p>
          <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-maroon leading-tight">
            Contact &amp; Program Enquiries
          </h1>
          <div className="w-16 h-[1px] bg-gold/60 mx-auto my-3" aria-hidden="true" />
          <p className="mt-3 text-base sm:text-lg text-charcoal/85 max-w-2xl mx-auto leading-relaxed">
            Temples, devotees, and event organizers across{' '}
            <strong className="font-semibold text-maroon">India &amp; USA</strong>{' '}
            are warmly invited to reach out directly for utsavs, concerts, and
            devotional gatherings.
          </p>
        </div>
      </section>

      {/* Main Contact Layout */}
      <section className="bg-parchment py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Direct Info Cards */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-sandalwood/60 border border-gold/30 rounded-xl p-5">
                <div className="flex items-start gap-3.5">
                  <MessageCircle
                    className="w-5 h-5 text-whatsapp shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-semibold">
                      WhatsApp Booking
                    </p>
                    <a
                      href={siteConfig.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block font-serif text-lg font-semibold text-maroon hover:text-saffron transition-colors break-words"
                    >
                      {siteConfig.contact.whatsappNumber}
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-sandalwood/60 border border-gold/30 rounded-xl p-5">
                <div className="flex items-start gap-3.5">
                  <PlayCircle
                    className="w-5 h-5 text-saffron shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-semibold">
                      YouTube Channel
                    </p>
                    <a
                      href={siteConfig.social.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block font-serif text-base sm:text-lg font-semibold text-maroon hover:text-saffron transition-colors break-words"
                    >
                      {siteConfig.social.youtubeChannelName}
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-sandalwood/60 border border-gold/30 rounded-xl p-5">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-maroon shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 space-y-2">
                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] text-gold font-semibold">
                        Heritage Location
                      </p>
                      <p className="mt-0.5 text-sm sm:text-base font-medium text-charcoal">
                        {siteConfig.heritageLocation}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-gold/20">
                      <p className="text-xs uppercase tracking-[0.16em] text-gold font-semibold">
                        Current Base
                      </p>
                      <p className="mt-0.5 text-sm sm:text-base font-medium text-charcoal">
                        {siteConfig.currentLocation}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-sandalwood/60 border border-gold/30 rounded-xl p-5">
                <div className="flex items-start gap-3.5">
                  <Sparkles
                    className="w-5 h-5 text-gold shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-semibold">
                      Available For
                    </p>
                    <p className="mt-1 text-sm sm:text-base text-charcoal/90 leading-relaxed">
                      Temple Utsavs, Haveli Sangeet Concerts, Devotional
                      Gatherings &amp; Cultural Events
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: WhatsApp Enquiry Form */}
            <div className="lg:col-span-7 bg-sandalwood/50 border border-gold/30 rounded-2xl p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-maroon">
                Send a Program Enquiry
              </h2>
              <p className="mt-1.5 text-sm text-charcoal/80">
                Fill in your event details below to open a pre-filled WhatsApp
                message directly with {siteConfig.artistName}.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs uppercase tracking-[0.14em] text-maroon font-semibold mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-gold/40 bg-parchment px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none focus:border-saffron focus:ring-1 focus:ring-saffron"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contactInfo"
                      className="block text-xs uppercase tracking-[0.14em] text-maroon font-semibold mb-1.5"
                    >
                      Email / Phone *
                    </label>
                    <input
                      id="contactInfo"
                      name="contactInfo"
                      type="text"
                      required
                      value={formData.contactInfo}
                      onChange={handleChange}
                      placeholder="Email or phone number"
                      className="w-full rounded-xl border border-gold/40 bg-parchment px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none focus:border-saffron focus:ring-1 focus:ring-saffron"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="location"
                      className="block text-xs uppercase tracking-[0.14em] text-maroon font-semibold mb-1.5"
                    >
                      City &amp; Country *
                    </label>
                    <input
                      id="location"
                      name="location"
                      type="text"
                      required
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="e.g., Phoenix, USA or Mumbai, India"
                      className="w-full rounded-xl border border-gold/40 bg-parchment px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none focus:border-saffron focus:ring-1 focus:ring-saffron"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="eventType"
                      className="block text-xs uppercase tracking-[0.14em] text-maroon font-semibold mb-1.5"
                    >
                      Event Type *
                    </label>
                    <select
                      id="eventType"
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-gold/40 bg-parchment px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-saffron focus:ring-1 focus:ring-saffron"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="preferredDate"
                    className="block text-xs uppercase tracking-[0.14em] text-maroon font-semibold mb-1.5"
                  >
                    Preferred Date (Optional)
                  </label>
                  <input
                    id="preferredDate"
                    name="preferredDate"
                    type="date"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gold/40 bg-parchment px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-saffron focus:ring-1 focus:ring-saffron"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs uppercase tracking-[0.14em] text-maroon font-semibold mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share venue details, occasion, or any specific requirements..."
                    className="w-full rounded-xl border border-gold/40 bg-parchment px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none focus:border-saffron focus:ring-1 focus:ring-saffron resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp text-white font-medium text-sm sm:text-base px-6 py-3 min-h-[48px] hover:opacity-95 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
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
