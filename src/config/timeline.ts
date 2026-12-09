export type TimelineEvent = {
  time: string;
  title: string;
  color: string;
  tag: string;
};

export const timelineConfig = {
  heading: 'TIMELINE',
  dateLabelday1: 'DECEMBER 11, 2026',
  dateLabelday2: 'DECEMBER 13, 2026',
  iconSrc: '/musiciconblue.svg',
  leftIconSrc: '/musicicon.svg',
  rightIconSrc: '/musicicon.svg',
  bottomTapeSrc: 'pixel.svg',
  timelinebottomTapeSrc: 'timelinebottomtape.svg',
  day1Events: [
    {
      time: 'FRI 7:00 PM',
      title: 'OPENING CEREMONY',
      color: '#A83320',
      tag: '#01',
    },
    {
      time: 'FRI 8:30 PM',
      title: 'PRUNE WORKSHOP',
      color: '#2A5266',
      tag: '#01',
    },
    {
      time: 'FRI 9:30 PM',
      title: 'ADAPTION WORKSHOP',
      color: '#A83320',
      tag: '#01',
    },
    {
      time: 'FRI 10:30 PM',
      title: 'TEAM BUILDING EVENT',
      color: '#2A5266',
      tag: '#01',
    },
    {
      time: 'SAT 12:00 AM',
      title: 'HACKING STARTS',
      color: '#A83320',
      tag: '#01',
    },
  ] satisfies TimelineEvent[],
  day2Events: [
    {
      time: 'SAT 3:00 PM',
      title: 'FUN EVENT',
      color: '#A83320',
      tag: '#01',
    },
    {
      time: 'SAT 9:00 PM',
      title: 'DISCORD CATCH-UP SESSION',
      color: '#2A5266',
      tag: '#01',
    },
    {
      time: 'SUN 12:00 PM',
      title: 'HACKING ENDS',
      color: '#A83320',
      tag: '#01',
    },
    {
      time: 'SUN 6:00 PM',
      title: 'CLOSING CEREMONY',
      color: '#2A5266',
      tag: '#01',
    },
  ] satisfies TimelineEvent[],
} as const;
