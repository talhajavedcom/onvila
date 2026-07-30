import Container from '@/shared/Container';

const stats = [
  { value: '4', label: 'Cleaning Services' },
  { value: 'IG3', label: 'Ilford Based' },
  { value: '24h', label: 'Quote Response' },
  { value: 'Essex', label: 'Proud to Serve' },
];

export default function StatsBar() {
  return (
    <section className="bg-brand-primary py-7 sm:py-9 overflow-x-clip">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-0">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={[
                'text-center px-3 sm:px-5',
                idx > 0 ? 'md:border-l md:border-white/15' : '',
              ].join(' ')}
            >
              <p className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-brand-accent">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-white/55 font-body mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
