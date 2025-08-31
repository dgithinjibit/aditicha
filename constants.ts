

import { Grade, Subject, MajorLevel, SubLevel } from './types.ts';

export const MAJOR_LEVEL_OPTIONS: {id: MajorLevel, label: string, description: string}[] = [
    { id: 'Early Years Education', label: 'Early Years', description: 'PP1 - Grade 3' },
    { id: 'Middle School', label: 'Middle School', description: 'Grade 4 - Grade 9' },
    { id: 'Senior School', label: 'Senior School', description: 'Grade 10 - Grade 12' },
];

export const LEVEL_HIERARCHY: Record<MajorLevel, { subLevels: SubLevel[] }> = {
    'Early Years Education': {
        subLevels: ['Pre-Primary', 'Lower Primary'],
    },
    'Middle School': {
        subLevels: ['Upper Primary', 'Junior Secondary'],
    },
    'Senior School': {
        subLevels: [], // Directly to grades
    },
};

export const GRADE_OPTIONS_BY_LEVEL: Record<SubLevel | 'Senior School', {id: Grade, label: string}[]> = {
    'Pre-Primary': [
        { id: 'PP1', label: 'PP1' },
        { id: 'PP2', label: 'PP2' },
    ],
    'Lower Primary': [
        { id: 'Grade 1', label: 'Grade 1' },
        { id: 'Grade 2', label: 'Grade 2' },
        { id: 'Grade 3', label: 'Grade 3' },
    ],
    'Upper Primary': [
        { id: 'Grade 4', label: 'Grade 4' },
        { id: 'Grade 5', label: 'Grade 5' },
        { id: 'Grade 6', label: 'Grade 6' },
    ],
    'Junior Secondary': [
        { id: 'Grade 7', label: 'Grade 7' },
        { id: 'Grade 8', label: 'Grade 8' },
        { id: 'Grade 9', label: 'Grade 9' },
    ],
    'Senior School': [
        { id: 'Grade 10', label: 'Grade 10' },
        { id: 'Grade 11', label: 'Grade 11' },
        { id: 'Grade 12', label: 'Grade 12' },
    ],
};

type SubjectOption = { id: Subject; label: string };
type GradeSubjects = { core: SubjectOption[]; optional: SubjectOption[] };

const grade1Subjects: GradeSubjects = {
    core: [
      { id: 'English Language Activities', label: 'English'},
      { id: 'Kiswahili Language Activities', label: 'Kiswahili'},
      { id: 'Kenyan Sign Language', label: 'Kenyan Sign Lang.'},
      { id: 'Indigenous Language Activities', label: 'Indigenous Lang.'},
      { id: 'Mathematical Activities', label: 'Math'},
      { id: 'Environmental Activities', label: 'Environment'},
      { id: 'Religious Education Activities', label: 'Religious Ed.'},
      { id: 'Movement and Creative Activities', label: 'Creative Activities'},
    ],
    optional: []
};

const grade4Subjects: GradeSubjects = {
    core: [
      { id: 'English', label: 'English'},
      { id: 'Kiswahili', label: 'Kiswahili'},
      { id: 'Kenyan Sign Language', label: 'Kenyan Sign Lang.'},
      { id: 'Mathematics', label: 'Mathematics'},
      { id: 'Religious Education', label: 'Religious Ed.'},
      { id: 'Science and Technology', label: 'Science & Tech'},
      { id: 'Agriculture and Nutrition', label: 'Agri. & Nutrition'},
      { id: 'Social Studies', label: 'Social Studies'},
      { id: 'Creative Arts', label: 'Creative Arts'},
    ],
    optional: []
};

const grade7Subjects: GradeSubjects = {
      core: [
          { id: 'English', label: 'English' },
          { id: 'Kiswahili', label: 'Kiswahili' },
          { id: 'Mathematics', label: 'Mathematics' },
          { id: 'Integrated Science', label: 'Integrated Sci.' },
          { id: 'Health Education', label: 'Health Ed.' },
          { id: 'Pre-Technical and Pre-Career Education', label: 'Pre-Technical' },
          { id: 'Social Studies', label: 'Social Studies' },
          { id: 'Religious Education', label: 'Religious Ed.' },
          { id: 'Business Studies', label: 'Business Studies' },
          { id: 'Agriculture', label: 'Agriculture' },
          { id: 'Life Skills Education', label: 'Life Skills' },
          { id: 'Sports and Physical Education', label: 'Sports & PE' },
      ],
      optional: [
          { id: 'Visual Arts', label: 'Visual Arts' },
          { id: 'Performing Arts', label: 'Performing Arts' },
          { id: 'Home Science', label: 'Home Science' },
          { id: 'Computer Science', label: 'Computer Sci.' },
          { id: 'Foreign Languages', label: 'Foreign Lang.' },
          { id: 'Kenyan Sign Language', label: 'Kenyan Sign Lang.' },
          { id: 'Indigenous Languages', label: 'Indigenous Lang.' },
      ]
};

const grade10Subjects: GradeSubjects = {
    core: [
        { id: 'English', label: 'English' },
        { id: 'Kiswahili', label: 'Kiswahili' },
        { id: 'Mathematics', label: 'Mathematics'},
        { id: 'Kenyan Sign Language', label: 'Kenyan Sign Lang.'},
        { id: 'Community Service Learning', label: 'Community Service' },
        { id: 'Physical Education', label: 'Physical Education' },
    ],
    optional: [
        // STEM
        { id: 'Physics', label: 'Physics' },
        { id: 'Chemistry', label: 'Chemistry' },
        { id: 'Biology', label: 'Biology' },
        { id: 'Agriculture', label: 'Agriculture' },
        { id: 'Computer Science', label: 'Computer Sci.' },
        // Social Sciences
        { id: 'History', label: 'History' },
        { id: 'Geography', label: 'Geography' },
        { id: 'Business Studies', label: 'Business Studies' },
        { id: 'Religious Education', label: 'Religious Ed.' },
        // Arts & Sports Science
        { id: 'Home Science', label: 'Home Science' },
        { id: 'Visual Arts', label: 'Visual Arts' },
        { id: 'Performing Arts', label: 'Performing Arts' },
        { id: 'Sports Science', label: 'Sports Science' },
        // Other Languages
        { id: 'Foreign Languages', label: 'Foreign Lang.' },
        { id: 'Indigenous Languages', label: 'Indigenous Lang.' },
    ]
};


export const SUBJECTS_BY_GRADE: Record<Grade, GradeSubjects> = {
  // Pre-Primary
  'PP1': {
    core: [
      { id: 'Language Activities', label: 'Language' },
      { id: 'Mathematical Activities', label: 'Math' },
      { id: 'Environmental Activities', label: 'Environment' },
      { id: 'Psychomotor and Creative Activities', label: 'Creative Play' },
      { id: 'Religious Education Activities', label: 'Religious Ed.' },
      { id: 'Pastoral Programme of Instruction (PPI)', label: 'PPI' },
    ],
    optional: [],
  },
  'PP2': {
    core: [
      { id: 'Language Activities', label: 'Language' },
      { id: 'Mathematical Activities', label: 'Math' },
      { id: 'Environmental Activities', label: 'Environment' },
      { id: 'Psychomotor and Creative Activities', label: 'Creative Play' },
      { id: 'Religious Education Activities', label: 'Religious Ed.' },
      { id: 'Pastoral Programme of Instruction (PPI)', label: 'PPI' },
    ],
    optional: [],
  },
  // Lower Primary
  'Grade 1': grade1Subjects,
  'Grade 2': grade1Subjects,
  'Grade 3': grade1Subjects,
  
  // Upper Primary
  'Grade 4': grade4Subjects,
  'Grade 5': grade4Subjects,
  'Grade 6': grade4Subjects,

  // Junior Secondary
  'Grade 7': grade7Subjects,
  'Grade 8': grade7Subjects,
  'Grade 9': grade7Subjects,
  
  // Senior School
  'Grade 10': grade10Subjects,
  'Grade 11': grade10Subjects,
  'Grade 12': grade10Subjects,
};