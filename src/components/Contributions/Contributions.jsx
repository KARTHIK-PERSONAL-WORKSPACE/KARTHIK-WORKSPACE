import { contributions, contributionStages } from '../../data';
import Section from '../common/Section';
import ContributionTree from './ContributionTree';

const stages = contributionStages
  .map((stage) => ({ ...stage, items: contributions.filter((item) => item.stage === stage.id) }))
  .filter((stage) => stage.items.length);
const total = stages.reduce((sum, stage) => sum + stage.items.length, 0);

/** "Beyond development": stages and their responsibilities as one simple tree diagram, readable at a glance. */
export default function Contributions() {
  return (
    <Section
      id="contributions"
      index="04"
      eyebrow="Beyond development"
      title="Organizational contributions"
    >
      <ContributionTree stages={stages} total={total} />
    </Section>
  );
}
