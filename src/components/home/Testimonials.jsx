import { Star } from 'lucide-react';
import Container from '@/shared/Container';

const reviews = [
  {
    name: 'Priya Kaur',
    role: 'Letting Agent, Ilford',
    initials: 'PK',
    text: 'Onvila did an outstanding end-of-tenancy clean for one of our properties in Goodmayes. The landlord was completely satisfied. Professional, thorough, and very good value. Already booked them for two more.',
  },
  {
    name: 'Marcus Webb',
    role: 'Office Manager, Barking',
    initials: 'MW',
    text: 'We use Onvila for our office cleaning twice a week and the standard is consistently excellent. The team works quietly around our staff and always leaves the place spotless.',
  },
  {
    name: 'Sonia Akhtar',
    role: 'Property Developer, East Ham',
    initials: 'SA',
    text: 'Post-construction clean on a new-build flat in Ilford — Onvila cleared everything quickly and left the property gleaming. They were easy to book, arrived on time, and did a fantastic job.',
  },
];

export default function Testimonials() {
  return (
    <section className="relative bg-brand-primary py-14 md:py-24 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: "url('/images/hero.jpg')" }}
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
          <span className="text-brand-accent font-body font-bold text-xs uppercase tracking-widest mb-3 block">
            Client Reviews
          </span>
          <h2 className="font-display font-extrabold text-white text-3xl md:text-5xl">
            What Our Clients Say
          </h2>
          <div className="w-12 h-1 bg-brand-accent rounded-full mt-3 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {reviews.map((review) => (
            <div key={review.name} className="bg-white rounded-2xl p-7 sm:p-8 shadow-lg">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} size={16} className="fill-brand-accent text-brand-accent" />
                ))}
              </div>
              <p className="font-body text-brand-text text-sm leading-relaxed mb-5">
                {review.text}
              </p>
              <div className="flex items-center gap-3 pt-5 border-t border-brand-primary/8">
                <div className="w-9 h-9 rounded-full bg-brand-primary text-white flex items-center justify-center font-display font-bold text-xs shrink-0">
                  {review.initials}
                </div>
                <div>
                  <p className="font-display font-bold text-brand-primary text-sm">{review.name}</p>
                  <p className="font-body text-brand-text-muted text-xs">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
