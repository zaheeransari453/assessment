import ScienceIcon from '../assets/science.svg';
import CodingIcon from '../assets/coding.svg';
import VocabularyIcon from '../assets/vocabulary.svg';
import CSSIcon from '../assets/css.svg';
import HistoryIcon from '../assets/history.svg';
import SpanishIcon from '../assets/spanish.svg';

import advanceScienceIcon from '../assets/advan-science.svg';
import geometryIcon from '../assets/geometry.svg';
import codingIcon from '../assets/coding2.svg';
import infoIcon from '../assets/info.svg';
import envelopIcon from '../assets/envelop.svg';

export const weeklyData = [
  {
    day: 'Mon',
    segments: [
      { type: 'grammar', value: 50 },
      { type: 'vocabulary', value: 20 },
      { type: 'writing', value: 30 },
    ],
  },
  {
    day: 'Tue',
    segments: [
      { type: 'grammar', value: 60 },
      { type: 'vocabulary', value: 15 },
      { type: 'writing', value: 25 },
    ],
  },
  {
    day: 'Wed',
    segments: [
      { type: 'grammar', value: 50 },
      { type: 'listening', value: 30 },
      { type: 'writing', value: 20 },
    ],
  },
  {
    day: 'Thr',
    segments: [
      { type: 'vocabulary', value: 45 },
      { type: 'writing', value: 55 },
    ],
  },
  {
    day: 'Fri',
    segments: [
      { type: 'writing', value: 70 },
      { type: 'vocabulary', value: 30 },
    ],
  },
  {
    day: 'Sat',
    segments: [
      { type: 'grammar', value: 55 },
      { type: 'listening', value: 45 },
    ],
  },
  {
    day: 'Sun',
    segments: [
      { type: 'writing', value: 50 },
      { type: 'grammar', value: 30 },
      { type: 'vocabulary', value: 20 },
    ],
  },
];

export const colorMap = {
  vocabulary: '#B6F09C',
  grammar: '#9157FB',
  listening: '#FF5A00',
  writing: '#A7A3A3',
};

export const cardsData = [
  {
    id: 1,
    level: 'intermediate skills',
    title: 'Science',
    color: '#9157FB',
    icon: ScienceIcon,
  },
  {
    id: 2,
    level: 'basic skills',
    title: 'Coding 101',
    color: '#5E81F4',
    icon: CodingIcon,
  },
  {
    id: 3,
    level: 'basic skills',
    title: 'Vocabulary',
    color: '#FF5A00',
    icon: VocabularyIcon,
  },
  {
    id: 4,
    level: 'intermediate skills',
    title: 'Basic CSS',
    color: '#03CE17',
    icon: CSSIcon,
  },
  {
    id: 5,
    level: 'basic skills',
    title: 'History',
    color: '#686B6E',
    icon: HistoryIcon,
  },
  {
    id: 6,
    level: 'business skills',
    title: 'Spanish',
    color: '#C985FF',
    icon: SpanishIcon,
  },
];

export const recommendedCourses = [
  {
    id: 1,
    title: 'Geometry Basics',
    desc: 'Lorem ipsum dolor sit, amet consect adipisicing elit.',
    icon: geometryIcon,
  },
  {
    id: 2,
    title: 'Intermediate Coding',
    desc: 'Lorem ipsum dolor sit amet consect, adipisicing elit.',
    icon: codingIcon,
  },
  {
    id: 3,
    title: 'Advanced Science',
    desc: 'Lorem ipsum dolor sit amet consect, adipisicing elit.',
    icon: advanceScienceIcon,
  },
];

export const recentActivities = [
  {
    id: 1,
    title: 'Eng - Vocabulary test',
    date: '24 Sep 2019, Friday',
    icon: infoIcon,
  },
  {
    id: 2,
    title: 'Eng - Send grammar Homework',
    date: '29 Sep 2019, Wednesday',
    icon: envelopIcon,
  },
  {
    id: 3,
    title: 'Eng - Vocabulary test',
    date: '05 Oct 2019, Monday',
    icon: envelopIcon,
  },
  {
    id: 4,
    title: 'Eng - Vocabulary test',
    date: '05 Oct 2019, Monday',
    icon: envelopIcon,
  },
];
