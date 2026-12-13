import Timeline from '../Timeline/Timeline';
import Section from '../common/Section';

/** Professional journey at SNR Edatas, shown first so the projects read in context. */
export default function Journey() {
  return (
    <Section
      id="journey"
      index="01"
      eyebrow="Professional journey"
      title="From joining to today"
    >
      <Timeline />
    </Section>
  );
}
