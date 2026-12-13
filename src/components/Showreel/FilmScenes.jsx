import { Box } from '@mui/material';
import { brand, categories, contributions, contributionStages, fieldActivities, metrics, profile, projects, skills, timeline } from '../../data';
import { areaTones, colors, fonts } from '../../theme/tokens';
import DataIcon from '../common/DataIcon';
import { countAt, drift, enter, fillX, fillY, fs, pulse, ring, shine, tracking, travel, u, walkX, walkY } from './filmMotion';

/**
 * The scenes of the overview film. Each one reads the portfolio data, so the
 * film always matches the page. Props: `local` (ms into the scene) drives the
 * counting numbers; `portrait` switches to a stacked layout on tall screens.
 */

const MONO = { fontFamily: fonts.mono, letterSpacing: '0.04em' };
const OVERLINE = { ...MONO, fontSize: fs(1.55, 11), textTransform: 'uppercase', letterSpacing: '0.16em', color: colors.inkMuted };

/** Full-frame layout with room kept free at the bottom for captions. */
function Frame({ children, center = false, sx }) {
  return (
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: center ? 'center' : 'stretch',
        textAlign: center ? 'center' : 'left',
        // Content stays within a readable width on very wide screens.
        px: `max(${u(8)}, calc((100% - ${u(172)}) / 2))`,
        pt: 'max(var(--top-room), calc(var(--u) * 7))',
        pb: 'var(--caption-room)',
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}

function Chapter({ children, delay = 0 }) {
  return (
    <Box sx={{ ...OVERLINE, color: colors.accent, mb: u(2.5), ...enter(delay, 'fade') }}>
      {children}
    </Box>
  );
}

/** Words that rise one by one out of a mask. */
function RevealWords({ text, delay = 0, stagger = 110, sx }) {
  const words = String(text).split(/\s+/).filter(Boolean);
  return (
    <Box component="span" aria-label={text} sx={{ display: 'block', ...sx }}>
      {words.map((word, index) => (
        <Box key={`${word}-${index}`} component="span" aria-hidden sx={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', pb: '0.1em', mb: '-0.1em' }}>
          <Box component="span" sx={{ display: 'inline-block', ...enter(delay + index * stagger, 'rise') }}>
            {word}
          </Box>
          {index < words.length - 1 && ' '}
        </Box>
      ))}
    </Box>
  );
}

function Rule({ delay = 0, width = 14, center = false }) {
  return <Box sx={{ width: u(width), height: '2px', bgcolor: colors.accent, my: u(2.5), mx: center ? 'auto' : 0, ...enter(delay, center ? 'drawCenter' : 'draw') }} />;
}

/* 1 · Opening ------------------------------------------------------------ */
export function Intro({ facts }) {
  return (
    <Frame center>
      <Box sx={{ position: 'relative', ...enter(200, 'focus') }}>
        <Box component="img" src={brand.logo} alt={brand.name} sx={{ display: 'block', height: u(17), width: 'auto' }} />
        {/* A light passes across the logo, clipped to its shape. */}
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            overflow: 'hidden',
            maskImage: `url(${brand.logo})`,
            WebkitMaskImage: `url(${brand.logo})`,
            maskSize: '100% 100%',
            WebkitMaskSize: '100% 100%',
            '&::after': {
              content: '""',
              position: 'absolute',
              top: 0,
              bottom: 0,
              width: '30%',
              background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.85), rgba(255,255,255,0))',
              animation: `${shine} 1400ms ease-in-out 1900ms both`,
            },
          }}
        />
      </Box>
      <Rule delay={1300} width={22} center />
      <Box sx={{ ...OVERLINE, fontSize: fs(1.7, 11), animation: `${tracking} 1800ms cubic-bezier(0.16, 1, 0.3, 1) 1500ms both` }}>{profile.documentTitle}</Box>
      <Box sx={{ ...MONO, mt: u(1.5), fontSize: fs(1.9), color: colors.accent, ...enter(2300) }}>
        {facts.since} — Present
      </Box>
    </Frame>
  );
}

/* 2 · Profile ------------------------------------------------------------ */
export function Profile({ portrait }) {
  // The company is shown by its logo above, so it is not named again.
  const lines = [
    [profile.workMode, profile.location].filter(Boolean).join(' · '),
    profile.domain,
  ].filter(Boolean);
  return (
    <Frame center={portrait}>
      <Box component="img" src={brand.mark ?? brand.logo} alt="" sx={{ height: u(7), width: 'auto', alignSelf: portrait ? 'center' : 'flex-start', mb: u(3), ...enter(0, 'fade') }} />
      <RevealWords
        text={profile.name}
        delay={300}
        stagger={160}
        sx={{ fontSize: fs(10, 26), fontWeight: 500, lineHeight: 1.05, letterSpacing: '-0.025em', color: colors.ink }}
      />
      <Box sx={{ mt: u(1.5), fontSize: fs(3.4, 15), color: colors.inkSoft, ...enter(1100) }}>{profile.designation}</Box>
      <Rule delay={1500} center={portrait} />
      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexDirection: 'column', alignItems: portrait ? 'center' : 'flex-start', gap: u(1.2) }}>
        {lines.map((line, index) => (
          <Box component="li" key={line} sx={{ display: 'flex', alignItems: 'center', gap: u(1.4), fontSize: fs(2.1, 12), color: colors.inkSoft, ...enter(1800 + index * 260) }}>
            <Box component="span" sx={{ width: u(0.9), height: u(0.9), minWidth: 5, minHeight: 5, borderRadius: '50%', bgcolor: colors.accent }} />
            {line}
          </Box>
        ))}
      </Box>
    </Frame>
  );
}

/* 3 · At a glance -------------------------------------------------------- */
const NUMERIC = /^(\d+)(\+?)$/;

export function Glance({ local, portrait }) {
  return (
    <Frame>
      <Chapter>At a glance</Chapter>
      <Box sx={{ display: 'grid', gridTemplateColumns: portrait ? 'repeat(2, minmax(0, 1fr))' : 'repeat(4, minmax(0, 1fr))', rowGap: u(5) }}>
        {metrics.map((metric, index) => {
          const delay = 300 + index * 320;
          const match = String(metric.value).match(NUMERIC);
          return (
            <Box
              key={metric.id}
              sx={{
                position: 'relative',
                pl: u(3),
                pr: u(2),
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: '1.5px',
                  bgcolor: colors.borderStrong,
                  ...enter(delay - 200, 'grow'),
                  transformOrigin: 'top center',
                },
              }}
            >
              <Box sx={{ ...OVERLINE, fontSize: fs(1.45, 11), ...enter(delay) }}>{metric.label}</Box>
              <Box sx={{ mt: u(1.2), fontSize: fs(portrait ? 6.4 : 5.8, 24), lineHeight: 1.05, whiteSpace: 'nowrap', letterSpacing: '-0.02em', color: colors.ink, fontVariantNumeric: 'tabular-nums', ...enter(delay + 100) }}>
                {match ? `${countAt(Number(match[1]), local, delay + 200)}${match[2]}` : metric.value}
              </Box>
              <Box sx={{ mt: u(1), fontSize: fs(1.8, 12), color: colors.inkMuted, ...enter(delay + 500) }}>{metric.caption}</Box>
            </Box>
          );
        })}
      </Box>
    </Frame>
  );
}

/* 4 · Journey: a rising staircase ----------------------------------------- */
export function Journey({ portrait }) {
  const count = timeline.length;
  if (portrait) {
    return (
      <Frame>
        <Chapter>Journey · {count} steps</Chapter>
        <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, position: 'relative', display: 'flex', flexDirection: 'column-reverse', gap: u(3.2) }}>
          {timeline.map((step, index) => (
            <Box component="li" key={step.id} sx={{ display: 'flex', gap: u(3), alignItems: 'baseline', ...enter(300 + index * 520) }}>
              <Box sx={{ fontSize: fs(4.2, 18), fontWeight: 300, color: colors.accent, minWidth: u(8) }}>{String(index + 1).padStart(2, '0')}</Box>
              <Box>
                <Box sx={{ fontSize: fs(2.6, 13), fontWeight: 600, color: colors.ink, lineHeight: 1.25 }}>{step.title}</Box>
                <Box sx={{ ...MONO, fontSize: fs(1.6, 11), color: step.current ? colors.accent : colors.inkMuted }}>{step.period}</Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Frame>
    );
  }
  return (
    <Frame sx={{ justifyContent: 'flex-end' }}>
      <Chapter>Journey · from joining to today</Chapter>
      <Box sx={{ position: 'relative' }}>
      <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`, gap: u(1.6), alignItems: 'end', height: u(52) }}>
        {timeline.map((step, index) => {
          const delay = 300 + index * 650;
          const height = 20 + (index * 44) / Math.max(1, count - 1);
          return (
            <Box component="li" key={step.id} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%' }}>
              <Box sx={{ ...enter(delay + 450) }}>
                <Box sx={{ ...MONO, fontSize: fs(1.35, 10), textTransform: 'uppercase', letterSpacing: '0.1em', color: colors.inkMuted }}>{step.tag}</Box>
                <Box sx={{ mt: u(0.6), fontSize: fs(2.15, 12), fontWeight: 600, lineHeight: 1.25, color: colors.ink }}>{step.title}</Box>
                <Box sx={{ ...MONO, mt: u(0.4), fontSize: fs(1.4, 10), color: step.current ? colors.accent : colors.inkMuted }}>{step.period}</Box>
              </Box>
              <Box
                sx={{
                  mt: u(1.6),
                  height: `${height}%`,
                  minHeight: u(8),
                  borderRadius: `${u(1)} ${u(1)} 0 0`,
                  bgcolor: step.current ? colors.accent : colors.accentSoft,
                  border: `1px solid ${step.current ? colors.accent : colors.borderStrong}`,
                  borderBottom: 0,
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'flex-start',
                  p: u(1.4),
                  ...enter(delay, 'grow'),
                }}
              >
                <Box sx={{ fontSize: fs(4.4, 16), fontWeight: 300, lineHeight: 1, color: step.current ? '#fff' : colors.accent }}>{String(index + 1).padStart(2, '0')}</Box>
                {step.current && (
                  <Box aria-hidden sx={{ position: 'absolute', inset: 0, borderRadius: 'inherit', border: `2px solid ${colors.accent}`, animation: `${ring} 2000ms ease-out ${300 + count * 650 + 900}ms infinite`, '@media (prefers-reduced-motion: reduce)': { display: 'none' } }} />
                )}
              </Box>
            </Box>
          );
        })}
      </Box>
      </Box>
      <Box sx={{ height: '1.5px', bgcolor: colors.ink, opacity: 0.5, ...enter(100, 'draw') }} />
    </Frame>
  );
}

/* 5 · Expertise ------------------------------------------------------------ */
export function Expertise({ portrait }) {
  const items = profile.expertise ?? [];
  const layers = (profile.expertiseLayers ?? [])
    .map((layer) => ({ ...layer, items: items.filter((item) => item.layer === layer.id) }))
    .filter((layer) => layer.items.length);
  const count = layers.length;
  const CYCLE = 3600; // one pass of the signal, top to bottom (ms)
  const railGap = portrait ? 8 : 5; // space between the rail and the layers
  const START = 300 + count * 260 + 600;
  // When the signal reaches layer i, as a share of one pass.
  const passAt = (index) => 0.08 + (index / Math.max(1, count - 1)) * 0.82;

  return (
    <Frame>
      <Chapter>End-to-end stack · Interface to infrastructure</Chapter>
      <Box sx={{ position: 'relative', pl: u(railGap) }}>
        {/* Rail */}
        <Box sx={{ position: 'absolute', left: u(1.4), top: u(3), bottom: u(3), width: '2px', bgcolor: colors.borderStrong, transformOrigin: 'top center', ...enter(100, 'grow') }}>
          {/* The signal */}
          <Box
            aria-hidden
            sx={{
              position: 'absolute',
              left: '50%',
              width: u(2.2),
              height: u(2.2),
              minWidth: 9,
              minHeight: 9,
              borderRadius: '50%',
              bgcolor: colors.accent,
              transform: 'translate(-50%, -50%)',
              boxShadow: `0 0 0 ${u(1)} rgba(47, 84, 130, 0.16)`,
              animation: `${travel} ${CYCLE}ms cubic-bezier(0.45, 0, 0.55, 1) ${START}ms infinite both`,
              '@media (prefers-reduced-motion: reduce)': { display: 'none' },
            }}
          />
        </Box>

        <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexDirection: 'column', gap: u(1.3) }}>
          {layers.map((layer, index) => {
            const delay = 300 + index * 260;
            const lightAt = START + passAt(index) * CYCLE - 0.06 * CYCLE;
            const light = { animation: `${pulse} ${CYCLE}ms linear ${lightAt}ms infinite both`, '@media (prefers-reduced-motion: reduce)': { display: 'none' } };
            return (
              <Box
                component="li"
                key={layer.id}
                sx={{ position: 'relative', display: 'grid', gridTemplateColumns: portrait ? '1fr' : `${u(20)} minmax(0, 1fr)`, alignItems: 'center', columnGap: u(2), rowGap: u(0.8), ...enter(delay, 'rise') }}
              >
                {/* Node on the rail */}
                <Box aria-hidden sx={{ position: 'absolute', left: `calc(${u(1.4 - railGap)} - 5px)`, top: portrait ? u(0.4) : '50%', mt: portrait ? 0 : '-6px', width: 12, height: 12, borderRadius: '50%', border: `2px solid ${colors.accent}`, bgcolor: colors.canvas }}>
                  <Box sx={{ position: 'absolute', inset: 1, borderRadius: '50%', bgcolor: colors.accent, ...light }} />
                </Box>
                <Box sx={{ ...MONO, fontSize: fs(1.4, 10), textTransform: 'uppercase', letterSpacing: '0.12em', color: colors.inkMuted }}>{layer.label}</Box>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: u(1.2) }}>
                  {layer.items.map((item) => (
                    <Box key={item.id} sx={{ position: 'relative', flex: '1 1 0', minWidth: portrait ? '100%' : u(40), display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: u(1.6), px: u(2), py: u(1.3), bgcolor: '#fff', border: `1px solid ${colors.border}`, borderRadius: u(1.2) }}>
                      {/* Lights up as the signal passes */}
                      <Box aria-hidden sx={{ position: 'absolute', inset: -1, borderRadius: 'inherit', border: `1.5px solid ${colors.accent}`, bgcolor: 'rgba(47, 84, 130, 0.05)', pointerEvents: 'none', ...light }} />
                      <Box sx={{ width: u(5), height: u(5), minWidth: 24, minHeight: 24, display: 'grid', placeItems: 'center', borderRadius: u(1), bgcolor: colors.accentSoft, color: colors.accent, '& svg': { width: '56%', height: '56%' } }}>
                        <DataIcon name={item.icon} size={20} strokeWidth={1.7} />
                      </Box>
                      <Box sx={{ fontSize: fs(2.3, 13), fontWeight: 600, color: colors.ink, minWidth: u(12) }}>{item.label}</Box>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: u(0.7) }}>
                        {String(item.detail ?? '')
                          .split('·')
                          .map((tag) => tag.trim())
                          .filter(Boolean)
                          .map((tag) => (
                            <Box key={tag} component="span" sx={{ px: u(0.9), py: u(0.25), fontSize: fs(1.35, 10), color: colors.inkSoft, bgcolor: colors.subtle, borderRadius: u(0.6), whiteSpace: 'nowrap' }}>
                              {tag}
                            </Box>
                          ))}
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Frame>
  );
}

/* 6 · Projects --------------------------------------------------------------- */
export function Projects({ local, portrait }) {
  const used = categories.filter((category) => category.count > 0 && category.id !== 'unassigned');
  const max = Math.max(1, ...used.map((category) => category.count));
  const live = projects.filter((project) => project.live);
  const notLive = projects.length - live.length;
  const reasons = profile.notLiveReasons ?? [];
  const REASONS_AT = 8500; // when the voice reaches the second sentence (ms)
  return (
    <Frame>
      <Chapter>Projects</Chapter>
      <Box sx={{ display: 'grid', gridTemplateColumns: portrait ? '1fr' : 'minmax(0, 0.9fr) minmax(0, 1.1fr)', gap: portrait ? u(4) : u(7), alignItems: 'start' }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: u(2), ...enter(200) }}>
            <Box sx={{ fontSize: fs(11, 34), lineHeight: 1, letterSpacing: '-0.03em', color: colors.ink, fontVariantNumeric: 'tabular-nums' }}>{countAt(projects.length, local, 300)}</Box>
            <Box sx={{ fontSize: fs(2.2, 12), color: colors.inkSoft }}>
              projects listed
              <Box component="span" sx={{ display: 'block', color: colors.success }}>{live.length} live</Box>
            </Box>
          </Box>
          {!portrait && (
            <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: u(3.5), p: 0, display: 'flex', flexDirection: 'column', gap: u(1.5) }}>
              {used.map((category, index) => (
                <Box component="li" key={category.id} sx={{ ...enter(700 + index * 200, 'fade') }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: fs(1.6, 11), color: colors.inkSoft }}>
                    <span>{category.short ?? category.label}</span>
                    <span>{category.count}</span>
                  </Box>
                  <Box sx={{ mt: u(0.5), height: u(0.7), minHeight: 3, bgcolor: colors.subtle, borderRadius: 4, overflow: 'hidden' }}>
                    <Box sx={{ height: '100%', width: `${(category.count / max) * 100}%`, bgcolor: colors.accent, ...enter(800 + index * 200, 'draw') }} />
                  </Box>
                </Box>
              ))}
            </Box>
          )}
        </Box>
        <Box>
          <Box sx={{ ...OVERLINE, fontSize: fs(1.4, 10), mb: u(1.5), ...enter(900, 'fade') }}>Live today</Box>
          <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: portrait ? '1fr' : 'repeat(2, minmax(0, 1fr))', columnGap: u(3), rowGap: u(1.4) }}>
            {live.map((project, index) => (
              <Box component="li" key={project.id} sx={{ display: 'flex', alignItems: 'baseline', gap: u(1.2), ...enter(1100 + index * 230) }}>
                <Box component="span" sx={{ width: u(0.9), height: u(0.9), minWidth: 5, minHeight: 5, borderRadius: '50%', bgcolor: colors.success, flexShrink: 0, transform: 'translateY(-0.1em)' }} />
                <Box sx={{ fontSize: fs(1.75, 12), fontWeight: 500, color: colors.ink, lineHeight: 1.3 }}>{project.name}</Box>
              </Box>
            ))}
          </Box>

          {/* Why the rest are not live yet, shown as the voice explains it */}
          {notLive > 0 && reasons.length > 0 && (
            <Box sx={{ mt: u(3.5), pt: u(2.5), borderTop: `1px solid ${colors.border}` }}>
              <Box sx={{ ...OVERLINE, fontSize: fs(1.4, 10), mb: u(1.5), ...enter(REASONS_AT, 'fade') }}>
                The other {notLive} · not live yet
              </Box>
              <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', gap: u(1.2) }}>
                {reasons.map((reason, index) => (
                  <Box
                    component="li"
                    key={reason.id}
                    sx={{ display: 'flex', alignItems: 'center', gap: u(1.1), px: u(1.6), py: u(0.9), bgcolor: '#fff', border: `1px solid ${colors.border}`, borderRadius: u(1), fontSize: fs(1.6, 11), color: colors.inkSoft, ...enter(REASONS_AT + 300 + index * 450, 'pop') }}
                  >
                    <Box sx={{ display: 'flex', color: colors.accent, '& svg': { width: 'max(13px, calc(var(--u) * 2))', height: 'max(13px, calc(var(--u) * 2))' } }}>
                      <DataIcon name={reason.icon} size={16} strokeWidth={1.8} />
                    </Box>
                    {reason.label}
                  </Box>
                ))}
              </Box>
            </Box>
          )}
        </Box>
      </Box>
    </Frame>
  );
}

/* 7 · Technologies ---------------------------------------------------------- */
const HIGHLIGHT = 'NVIDIA Omniverse';

export function Technologies({ local, facts, portrait }) {
  const groups = skills.filter((group) => group.technologies.length);
  const tone = (group) => (areaTones[group.id] ?? areaTones.default).fg;
  const names = groups.flatMap((group) => group.technologies.filter((name) => name !== HIGHLIGHT).map((name) => ({ name, color: tone(group) })));
  const rowCount = portrait ? 4 : 3;
  const rows = Array.from({ length: rowCount }, (_, row) => names.filter((_, index) => index % rowCount === row));
  const highlightAt = 3600;

  return (
    <Frame>
      <Chapter>Technical exposure</Chapter>
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: u(2), ...enter(200) }}>
        <Box sx={{ fontSize: fs(9, 30), lineHeight: 1, letterSpacing: '-0.03em', color: colors.ink, fontVariantNumeric: 'tabular-nums' }}>{countAt(Number(facts.technologies), local, 300, 1600)}</Box>
        <Box sx={{ fontSize: fs(2.2, 12), color: colors.inkSoft }}>technologies across {facts.domains} areas</Box>
      </Box>

      <Box sx={{ mt: u(2.6), display: 'flex', height: u(1.8), minHeight: 7, gap: '2px', borderRadius: u(0.6), overflow: 'hidden' }}>
        {groups.map((group, index) => (
          <Box key={group.id} sx={{ flex: group.technologies.length, bgcolor: tone(group), ...enter(700 + index * 140, 'draw') }} />
        ))}
      </Box>
      <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: u(1.2), p: 0, display: 'flex', flexWrap: 'wrap', columnGap: u(2.4), rowGap: u(0.6), ...enter(1800, 'fade') }}>
        {groups.map((group) => (
          <Box component="li" key={group.id} sx={{ display: 'flex', alignItems: 'center', gap: u(0.8), fontSize: fs(1.35, 10), color: colors.inkSoft }}>
            <Box component="span" sx={{ width: u(1), height: u(1), minWidth: 6, minHeight: 6, borderRadius: '2px', bgcolor: tone(group) }} />
            {group.title} {group.technologies.length}
          </Box>
        ))}
      </Box>

      {/* Every technology, flowing past in streams */}
      <Box aria-hidden sx={{ mt: u(3), mx: `calc(${u(-8)})`, display: 'flex', flexDirection: 'column', gap: u(1.1), maskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)', WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)', ...enter(2000, 'fade') }}>
        {rows.map((row, rowIndex) => (
          <Box key={rowIndex} sx={{ overflow: 'hidden' }}>
            <Box
              sx={{
                display: 'flex',
                width: 'max-content',
                gap: u(1),
                animation: `${drift} ${38 + rowIndex * 9}s linear infinite`,
                animationDirection: rowIndex % 2 ? 'reverse' : 'normal',
                '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
              }}
            >
              {[...row, ...row].map((item, index) => (
                <Box key={`${item.name}-${index}`} component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: u(0.8), px: u(1.4), py: u(0.5), fontSize: fs(1.55, 11), color: colors.inkSoft, bgcolor: '#fff', border: `1px solid ${colors.border}`, borderRadius: u(0.8), whiteSpace: 'nowrap' }}>
                  <Box component="span" sx={{ width: u(0.8), height: u(0.8), minWidth: 5, minHeight: 5, borderRadius: '50%', bgcolor: item.color }} />
                  {item.name}
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Box>

      {/* And the newest */}
      <Box sx={{ mt: u(3), display: 'flex', justifyContent: 'center', ...enter(highlightAt, 'pop') }}>
        <Box sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: u(1.4), px: u(2.4), py: u(1.1), fontSize: fs(2.1, 13), fontWeight: 600, color: '#fff', bgcolor: colors.accent, borderRadius: u(1) }}>
          <Box aria-hidden sx={{ position: 'absolute', inset: 0, borderRadius: 'inherit', border: `2px solid ${colors.accent}`, animation: `${ring} 1800ms ease-out ${highlightAt + 400}ms infinite`, '@media (prefers-reduced-motion: reduce)': { display: 'none' } }} />
          Now working with {HIGHLIGHT}
          <Box component="span" sx={{ ...MONO, fontSize: fs(1.2, 9), px: u(0.8), py: u(0.2), borderRadius: u(0.5), bgcolor: 'rgba(255,255,255,0.2)' }}>New</Box>
        </Box>
      </Box>
    </Frame>
  );
}

/* 8 · Beyond code -------------------------------------------------------- */
export function Contributions({ portrait }) {
  return (
    <Frame>
      <Chapter>Beyond code · {contributions.length} responsibilities</Chapter>
      <Box sx={{ display: 'grid', gridTemplateColumns: portrait ? '1fr' : `repeat(${contributionStages.length}, minmax(0, 1fr))`, gap: portrait ? u(3) : u(3.5) }}>
        {contributionStages.map((stage, index) => {
          const items = contributions.filter((item) => item.stage === stage.id);
          const delay = 300 + index * 700;
          return (
            <Box key={stage.id}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: u(1.4), ...enter(delay) }}>
                <Box sx={{ ...MONO, fontSize: fs(1.5, 11), color: '#fff', bgcolor: colors.accent, borderRadius: u(0.6), px: u(0.9), py: u(0.2) }}>{String(index + 1).padStart(2, '0')}</Box>
                <Box sx={{ fontSize: fs(2.8, 14), fontWeight: 600, color: colors.ink }}>{stage.title}</Box>
              </Box>
              {!portrait && <Box sx={{ mt: u(0.8), fontSize: fs(1.6, 11), color: colors.inkMuted, ...enter(delay + 200) }}>{stage.summary}</Box>}
              <Box sx={{ mt: u(1.6), height: '1.5px', bgcolor: colors.borderStrong, ...enter(delay + 100, 'draw') }} />
              <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: u(1.6), p: 0, display: 'flex', flexDirection: 'column', gap: u(1.1) }}>
                {items.map((item, itemIndex) => (
                  <Box component="li" key={item.id} sx={{ display: 'flex', gap: u(1.2), fontSize: fs(1.75, 12), color: colors.inkSoft, lineHeight: 1.35, ...enter(delay + 400 + itemIndex * 220) }}>
                    <Box component="span" sx={{ flexShrink: 0, width: u(1.2), minWidth: 6, height: '1.5px', bgcolor: colors.accent, mt: '0.7em' }} />
                    {item.title}
                  </Box>
                ))}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Frame>
  );
}

/* 9 · Field operations: election cameras -------------------------------- */
export function Elections({ local, portrait }) {
  const activity = fieldActivities.find((item) => item.id === 'tn-elections-2026');
  if (!activity) return null;
  const stepAt = (index) => 900 + index * 1500; // each step as the voice reaches it
  const cameras = countAt(100000, local, 300, 2400).toLocaleString('en-IN');
  return (
    <Frame>
      <Chapter>Field operations · {activity.context}</Chapter>
      <Box sx={{ display: 'grid', gridTemplateColumns: portrait ? '1fr' : 'minmax(0, 0.85fr) minmax(0, 1.15fr)', gap: portrait ? u(4) : u(7), alignItems: 'center' }}>
        <Box>
          <Box sx={{ fontSize: fs(portrait ? 8 : 9.5, 30), lineHeight: 1, letterSpacing: '-0.03em', color: colors.ink, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', ...enter(200) }}>
            ~{cameras}
          </Box>
          <Box sx={{ mt: u(1), fontSize: fs(2.2, 12), color: colors.inkSoft, ...enter(500) }}>cameras · around 1 lakh</Box>
          <Box sx={{ mt: u(2.5), fontSize: fs(2.7, 14), fontWeight: 600, color: colors.ink, lineHeight: 1.25, ...enter(700) }}>{activity.title}</Box>
          {!portrait && (
            <Box sx={{ mt: u(1), fontSize: fs(1.75, 12), color: colors.inkMuted, maxWidth: u(62), lineHeight: 1.45, ...enter(900) }}>
              From the warehouse to the field, and on to the district coordinators.
            </Box>
          )}
        </Box>
        <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: portrait ? '1fr' : 'repeat(2, minmax(0, 1fr))', gap: portrait ? u(1.6) : u(1.6) }}>
          {activity.steps.map((step, index) => (
            <Box
              component="li"
              key={step.title}
              sx={{ position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: u(1.6), px: u(2), py: portrait ? u(1.2) : u(1.8), bgcolor: '#fff', border: `1px solid ${colors.border}`, borderRadius: u(1.2), ...enter(stepAt(index), 'pop') }}
            >
              <Box sx={{ width: u(5), height: u(5), minWidth: 26, minHeight: 26, flexShrink: 0, display: 'grid', placeItems: 'center', borderRadius: u(1), bgcolor: colors.accentSoft, color: colors.accent, '& svg': { width: '54%', height: '54%' } }}>
                <DataIcon name={step.icon} size={20} strokeWidth={1.7} />
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Box sx={{ ...MONO, fontSize: fs(1.25, 9), color: colors.accent }}>{String(index + 1).padStart(2, '0')}</Box>
                <Box sx={{ fontSize: fs(1.9, 12), fontWeight: 600, color: colors.ink, lineHeight: 1.25 }}>{step.title}</Box>
              </Box>
              {/* A line that draws under each step as it is reached */}
              <Box aria-hidden sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '2px', bgcolor: colors.accent, ...enter(stepAt(index) + 250, 'draw') }} />
            </Box>
          ))}
        </Box>
      </Box>
    </Frame>
  );
}

/* 10 · Field operations: onsite 3D survey ---------------------------------- */
const SURVEY_OUTPUTS = ['3D scan data', 'Building information modelling', '3D plans', 'Digital twin'];

export function Survey({ portrait }) {
  const activity = fieldActivities.find((item) => item.id === 'nashik-3d-survey');
  if (!activity) return null;
  const places = activity.places ?? [];
  const count = places.length;
  const WALK_AT = 1200;
  const WALK_MS = 7200; // the walk from the first station to the last
  const reachAt = (index) => WALK_AT + (index / Math.max(1, count - 1)) * WALK_MS;
  const outputsAt = reachAt(count - 1) + 500;
  const NODE = portrait ? 4 : 3.4; // station marker size (film units)
  const still = { '@media (prefers-reduced-motion: reduce)': { animation: 'none' } };

  const node = (index) => (
    <Box sx={{ position: 'relative', width: u(NODE), height: u(NODE), minWidth: 16, minHeight: 16, flexShrink: 0, borderRadius: '50%', border: `2px solid ${colors.accent}`, bgcolor: colors.canvas, zIndex: 1 }}>
      <Box sx={{ position: 'absolute', inset: '18%', borderRadius: '50%', bgcolor: colors.accent, ...enter(reachAt(index), 'pop') }} />
    </Box>
  );
  const walker = (
    <Box sx={{ width: u(NODE + 2.4), height: u(NODE + 2.4), minWidth: 24, minHeight: 24, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: colors.ink, color: '#fff', boxShadow: `0 0 0 ${u(1)} rgba(47, 84, 130, 0.18)`, '& svg': { width: '52%', height: '52%' } }}>
      <DataIcon name="survey" size={18} strokeWidth={1.8} />
    </Box>
  );

  return (
    <Frame>
      <Chapter>Onsite survey · Nashik Simhastha Kumbh Mela 2027</Chapter>
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: u(2), ...enter(200) }}>
        <Box sx={{ fontSize: fs(portrait ? 9 : 10, 32), lineHeight: 1, letterSpacing: '-0.03em', color: colors.ink }}>{count}</Box>
        <Box sx={{ fontSize: fs(2.2, 12), color: colors.inkSoft, lineHeight: 1.35 }}>railway stations, walked with a satellite-based 3D scanner</Box>
      </Box>

      {portrait ? (
        /* The route, top to bottom */
        <Box sx={{ position: 'relative', mt: u(4), pl: u(NODE + 4) }}>
          <Box aria-hidden sx={{ position: 'absolute', left: u(NODE / 2 + 1.2), top: u(NODE / 2), bottom: u(NODE / 2), width: '2px', bgcolor: colors.borderStrong }}>
            <Box sx={{ position: 'absolute', left: 0, top: 0, width: '100%', bgcolor: colors.accent, animation: `${fillY} ${WALK_MS}ms linear ${WALK_AT}ms both`, ...still }} />
            <Box sx={{ position: 'absolute', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 2, animation: `${walkY} ${WALK_MS}ms linear ${WALK_AT}ms both`, ...still }}>{walker}</Box>
          </Box>
          <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexDirection: 'column', gap: u(3.4) }}>
            {places.map((place, index) => (
              <Box component="li" key={place} sx={{ position: 'relative', display: 'flex', alignItems: 'center', minHeight: u(NODE), ...enter(300 + index * 120, 'fade') }}>
                <Box sx={{ position: 'absolute', left: `calc(${u(-(NODE + 4) + 1.2)})` }}>{node(index)}</Box>
                <Box sx={{ ...MONO, fontSize: fs(1.4, 10), color: colors.inkMuted, mr: u(1.6) }}>{String(index + 1).padStart(2, '0')}</Box>
                <Box sx={{ fontSize: fs(2.4, 13), fontWeight: 600, color: colors.ink }}>{place}</Box>
              </Box>
            ))}
          </Box>
        </Box>
      ) : (
        /* The route, left to right */
        <Box sx={{ position: 'relative', mt: u(6), mx: u(2) }}>
          <Box aria-hidden sx={{ position: 'absolute', left: u(NODE / 2), right: u(NODE / 2), top: u(NODE / 2), height: '2px', mt: '-1px', bgcolor: colors.borderStrong }}>
            <Box sx={{ position: 'absolute', left: 0, top: 0, height: '100%', bgcolor: colors.accent, animation: `${fillX} ${WALK_MS}ms linear ${WALK_AT}ms both`, ...still }} />
            <Box sx={{ position: 'absolute', top: '50%', transform: 'translate(-50%, -50%)', zIndex: 2, animation: `${walkX} ${WALK_MS}ms linear ${WALK_AT}ms both`, ...still }}>{walker}</Box>
          </Box>
          <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', justifyContent: 'space-between' }}>
            {places.map((place, index) => (
              <Box component="li" key={place} sx={{ display: 'flex', flexDirection: 'column', alignItems: index === 0 ? 'flex-start' : index === count - 1 ? 'flex-end' : 'center', width: u(NODE), overflow: 'visible', ...enter(300 + index * 120, 'fade') }}>
                {node(index)}
                <Box sx={{ mt: u(2.4), textAlign: index === 0 ? 'left' : index === count - 1 ? 'right' : 'center', whiteSpace: 'nowrap', ...enter(reachAt(index), 'rise') }}>
                  <Box sx={{ ...MONO, fontSize: fs(1.35, 10), color: colors.inkMuted }}>{String(index + 1).padStart(2, '0')}</Box>
                  <Box sx={{ mt: u(0.4), fontSize: fs(2.2, 12), fontWeight: 600, color: colors.ink }}>{place}</Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      )}

      {/* What the scans became */}
      <Box component="ol" aria-label="Scan data used for" sx={{ listStyle: 'none', m: 0, mt: portrait ? u(4) : u(6), p: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: u(1.2) }}>
        {SURVEY_OUTPUTS.map((output, index) => (
          <Box component="li" key={output} sx={{ display: 'flex', alignItems: 'center', gap: u(1.2), ...enter(outputsAt + index * 450, 'pop') }}>
            {index > 0 && <Box aria-hidden component="span" sx={{ color: colors.accent, fontSize: fs(2, 12) }}>→</Box>}
            <Box component="span" sx={{ px: u(1.6), py: u(0.8), fontSize: fs(1.7, 11), fontWeight: 500, color: index === SURVEY_OUTPUTS.length - 1 ? '#fff' : colors.inkSoft, bgcolor: index === SURVEY_OUTPUTS.length - 1 ? colors.accent : '#fff', border: `1px solid ${index === SURVEY_OUTPUTS.length - 1 ? colors.accent : colors.border}`, borderRadius: u(1), whiteSpace: 'nowrap' }}>
              {output}
            </Box>
          </Box>
        ))}
      </Box>
    </Frame>
  );
}

/* 11 · Close -------------------------------------------------------------- */
export function Outro() {
  return (
    <Frame center sx={{ pb: 'calc(var(--caption-room) + var(--u) * 7)' }}>
      <Box component="img" src={brand.logo} alt={brand.name} sx={{ height: u(11), width: 'auto', ...enter(200, 'focus') }} />
      <Rule delay={1000} width={16} center />
      <Box sx={{ fontSize: fs(5.4, 22), fontWeight: 500, letterSpacing: '-0.02em', color: colors.ink, ...enter(1200) }}>{profile.name}</Box>
      <Box sx={{ mt: u(0.8), fontSize: fs(2.3, 13), color: colors.inkSoft, ...enter(1450) }}>
        {profile.designation}
      </Box>
      <Box sx={{ mt: u(3), fontFamily: fonts.editorial, fontStyle: 'italic', fontSize: fs(2.4, 14), color: colors.accent, ...enter(2000, 'fade') }}>
        Thank you for watching
      </Box>
    </Frame>
  );
}
