import { useState } from 'react';
import { motion } from 'framer-motion';
import { Radio, MapPin, Award, Calendar, MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const EVENT_TYPES = [
  'Temple Program',
  'Private Gathering',
  'Concert',
  'Other',
];

export function BookingSection() {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const lines = [
      `Namaste Malhar Gandharva ji,`,
      `I would like to enquire about a Haveli Sangeet program.`,
      ``,
      `*Name:* ${name.trim() || 'Not provided'}`,
      `*City / Country:* ${location.trim() || 'Not provided'}`,
      `*Event Type:* ${eventType}`,
    ];

    if (message.trim()) {
      lines.push(`*Message:* ${message.trim()}`);
    }

    const encodedText = encodeURIComponent(lines.join('\n'));
    const whatsappTarget = `${siteConfig.contact.whatsappUrl}?text=${encodedText}`;
    window.open(whatsappTarget, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="booking"
      className="bg-sandalwood/80 border-y border-gold/25 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-saffron font-semibold mb-2.5">
            Invitations &amp; Seva
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-maroon tracking-tight">
            About &amp; Program Enquiry
          </h2>
          <div
            className="w-16 h-[1px] bg-gold/60 mx-auto my-3"
            aria-hidden="true"
          />
          <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
            Invite {siteConfig.artistName} for temple utsavs, Haveli Sangeet
            baithaks, and cultural concerts across India and the United States.
          </p>
        </motion.div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Artist Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 bg-parchment border border-gold/30 rounded-xl p-6 sm:p-7"
          >
            <h3 className="font-serif text-2xl font-semibold text-maroon mb-5">
              {siteConfig.artistName}
            </h3>

            <ul className="space-y-4 text-sm sm:text-base text-charcoal/85">
              <li className="flex items-start gap-3">
                <Award
                  className="w-5 h-5 text-saffron shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{siteConfig.title}</span>
              </li>
              <li className="flex items-start gap-3">
                <Radio
                  className="w-5 h-5 text-saffron shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{siteConfig.credentials}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 text-saffron shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Roots: Kankroli, Rajasthan | Based in: Phoenix, Arizona, USA
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Calendar
                  className="w-5 h-5 text-saffron shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Available for: Temple Utsavs, Haveli Sangeet Programs,
                  Cultural Concerts &amp; Devotional Gatherings (India &amp; USA)
                </span>
              </li>
            </ul>
          </motion.div>

          {/* Right Column: Quick WhatsApp Enquiry Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 bg-parchment border border-gold/30 rounded-xl p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs uppercase tracking-[0.12em] font-semibold text-maroon mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Ramesh Sharma"
                  className="w-full rounded-lg border border-gold/40 bg-white/80 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none focus:border-saffron focus:ring-1 focus:ring-saffron"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-location"
                  className="block text-xs uppercase tracking-[0.12em] font-semibold text-maroon mb-1.5"
                >
                  City / Country (India or USA)
                </label>
                <input
                  id="booking-location"
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Phoenix, AZ or Udaipur, India"
                  className="w-full rounded-lg border border-gold/40 bg-white/80 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none focus:border-saffron focus:ring-1 focus:ring-saffron"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-event-type"
                className="block text-xs uppercase tracking-[0.12em] font-semibold text-maroon mb-1.5"
              >
                Event Type
              </label>
              <select
                id="booking-event-type"
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="w-full rounded-lg border border-gold/40 bg-white/80 px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-saffron focus:ring-1 focus:ring-saffron"
              >
                {EVENT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="booking-message"
                className="block text-xs uppercase tracking-[0.12em] font-semibold text-maroon mb-1.5"
              >
                Optional Message
              </label>
              <textarea
                id="booking-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share preferred dates, temple/venue details, or any special requests..."
                className="w-full rounded-lg border border-gold/40 bg-white/80 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none focus:border-saffron focus:ring-1 focus:ring-saffron resize-y"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-lg bg-whatsapp text-white font-medium text-sm sm:text-base px-6 py-3 hover:opacity-95 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Send Enquiry on WhatsApp</span>
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default BookingSection;
