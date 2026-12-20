import type { TimelineGroup } from './types';

/**
 * Timeline groups for the Education & Training section. Each group renders
 * as its own column. Add a group (e.g. "Experience") or items as needed.
 */
export const timeline: TimelineGroup[] = [
  {
    name: 'Education',
    icon: 'graduation',
    items: [
      {
        title: 'B.E. in Computer Science and Engineering (AI & ML)',
        organization: 'AMC Engineering College',
        location: 'Bengaluru, Karnataka, India',
        period: 'Sep 2023 – Present',
        badge: 'CGPA 7.62',
      },
      {
        title: 'Class XII (CBSE), PCM with Computer Science',
        organization: 'Delhi Public School',
        location: 'Siliguri, West Bengal, India',
        period: '2020 – 2022',
        badge: '72.0%',
      },
      {
        title: 'Class X (ICSE)',
        organization: 'St. Augustine’s School',
        location: 'Kalimpong, West Bengal, India',
        period: 'Completed 2020',
        badge: '90.6%',
      },
    ],
  },
  {
    name: 'Training',
    icon: 'award',
    items: [
      {
        title: 'Technical Training',
        organization: 'TNS India Foundation',
        location: 'Bengaluru, India',
        period: 'Aug 2026 – Oct 2026',
        bullets: ['Covered Python programming, machine learning and soft skills.'],
      },
    ],
  },
];
