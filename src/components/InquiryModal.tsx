import { useEffect, useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import { motion } from 'motion/react';

interface InquiryModalProps {
  initialReference?: string;
  onClose: () => void;
}

export function InquiryModal({ initialReference = '', onClose }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [typology, setTypology] = useState('Residential');
  const [location, setLocation] = useState('');
  const [brief, setBrief] = useState(
    initialReference ? `Inspired by ${initialReference}: ` : ''
  );
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.99 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-white text-[#0A0A0A] rounded-2xl border border-black/10 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between gap-4 px-6 md:px-8 py-5 border-b border-black/10">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
              Oslo · New York
            </p>
            <h2
              id="inquiry-modal-title"
              className="display-font text-2xl font-semibold tracking-tight mt-0.5"
            >
              Commission Brief
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close commission inquiry"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-black/10 hover:bg-[#0A0A0A] hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-black"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 md:p-10 text-center space-y-5">
            <div className="w-12 h-12 mx-auto rounded-full bg-[#0A0A0A] text-white flex items-center justify-center">
              <Check className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <h3 className="display-font text-xl font-semibold tracking-tight">
                Brief Received
              </h3>
              <p className="text-sm text-neutral-600 max-w-sm mx-auto leading-relaxed">
                Thank you, {name}. Our partners in Oslo and New York review new site briefs weekly and will respond to{' '}
                <span className="font-medium text-[#0A0A0A]">{email}</span> within 3 business days.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-6 py-2.5 bg-[#0A0A0A] text-white text-xs font-medium uppercase tracking-[0.14em] hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              Return to Studio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-neutral-700">Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Astrid Lindholm"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F7] border border-black/10 rounded-lg focus:outline-none focus:border-[#0A0A0A]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-neutral-700">Email</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="astrid@example.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F7] border border-black/10 rounded-lg focus:outline-none focus:border-[#0A0A0A]"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-neutral-700">Project Typology</span>
                <select
                  value={typology}
                  onChange={(e) => setTypology(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F7] border border-black/10 rounded-lg focus:outline-none focus:border-[#0A0A0A]"
                >
                  <option value="Residential">Residential</option>
                  <option value="Cultural / Public">Cultural / Public</option>
                  <option value="Adaptive Reuse">Adaptive Reuse</option>
                  <option value="Pavilion / Concept">Pavilion / Concept</option>
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-neutral-700">Site Location</span>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Oslo, Norway"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F7] border border-black/10 rounded-lg focus:outline-none focus:border-[#0A0A0A]"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-neutral-700">
                Site Context &amp; Program Notes
              </span>
              <textarea
                rows={4}
                required
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Share approximate floor area, terrain characteristics, and target timeline."
                className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F7] border border-black/10 rounded-lg focus:outline-none focus:border-[#0A0A0A] resize-none"
              />
            </label>

            <div className="pt-2 flex items-center justify-between gap-4">
              <span className="text-xs text-neutral-500">
                Direct: hello@littleline.studio
              </span>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#0A0A0A] text-white text-xs font-medium uppercase tracking-[0.14em] hover:bg-neutral-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-black"
              >
                Send Inquiry
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
