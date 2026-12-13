/**
 * Field operations: organisation-level work on the ground, alongside the
 * software projects. Facts only, in my own words; bracketed text is still
 * to be confirmed.
 *
 * Shape:
 * {
 *   id, icon,                 // icon: key from components/common/iconRegistry.js
 *   context,                  // the programme or event
 *   title, period,
 *   figure: { value, label }, // the one number that gives the scale
 *   summary,
 *   steps: [{ title, detail, icon }], // what I did, in order
 *   places: [],               // optional: sites covered
 *   project,                  // optional: id of the related project (opens its details)
 * }
 */
const fieldActivities = [
  {
    id: 'tn-elections-2026',
    icon: 'election',
    context: 'Tamil Nadu Assembly Elections 2026',
    title: 'Camera operations and field support',
    period: '2026',
    figure: { value: '1 lakh', label: 'cameras, approximately (about 100,000)' },
    summary:
      'Coordinated the camera operation for the Tamil Nadu Assembly Elections 2026, from the warehouse to the field and on to the district coordinators.',
    steps: [
      { title: 'Warehouse coordination', detail: 'Worked with the warehouse management team.', icon: 'warehouse' },
      { title: 'Team management', detail: 'Managed the people on the operation.', icon: 'team' },
      { title: 'Camera dispatch', detail: 'Coordinated the dispatch of around 1 lakh cameras.', icon: 'dispatch' },
      { title: 'End-to-end packaging', detail: 'Handled the packaging activities end to end.', icon: 'packaging' },
      { title: 'Field technical support', detail: 'Gave technical support and installation directions to the field teams.', icon: 'fieldSupport' },
      { title: 'Data copying and dispatch', detail: 'Copied the data and dispatched it to the district coordinators.', icon: 'dataCopy' },
    ],
  },
  {
    id: 'nashik-3d-survey',
    icon: 'survey',
    context: 'Nashik Simhastha Kumbh Mela 2027 · Central Railway',
    title: 'Onsite survey and 3D scanning',
    period: '[Survey dates]',
    figure: { value: '5', label: 'railway stations walked and scanned' },
    summary:
      'Surveyed all five stations on site with the 3D scanning team, walking each one with a satellite-based 3D scanner to capture complete scan data for building information modelling (BIM), the 3D plans and the digital twin.',
    steps: [
      { title: 'Onsite survey', detail: 'Surveyed the five stations in person.', icon: 'location' },
      { title: 'Coordination with the 3D scanning team', detail: 'Planned and coordinated the scanning with the team.', icon: 'team' },
      { title: 'Station walk-throughs', detail: 'Walked every station manually with a satellite-based 3D scanner, covering each station completely.', icon: 'scan' },
      { title: 'Scan data for BIM and the digital twin', detail: 'Collected the 3D scan data used for building information modelling, the 3D plans and the digital twin.', icon: 'digitalTwin' },
    ],
    places: ['Nasik Road', 'Devlali', 'Odha', 'Kasbe Sukene', 'Kherwadi'],
    project: 'project-01',
  },
];

export default fieldActivities;
