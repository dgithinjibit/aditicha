

export type Subject =
  // Pre-Primary
  | 'Language Activities'
  | 'Mathematical Activities'
  | 'Environmental Activities'
  | 'Psychomotor and Creative Activities'
  | 'Religious Education Activities'
  | 'Pastoral Programme of Instruction (PPI)'
  // Lower Primary
  | 'English Language Activities'
  | 'Kiswahili Language Activities'
  | 'Indigenous Language Activities'
  | 'Movement and Creative Activities'
  // Upper Primary
  | 'English'
  | 'Kiswahili'
  | 'Mathematics'
  | 'Science and Technology'
  | 'Agriculture and Nutrition'
  | 'Social Studies'
  | 'Creative Arts'
  | 'Religious Education'
  // Junior Secondary - Core
  | 'Integrated Science'
  | 'Health Education'
  | 'Pre-Technical and Pre-Career Education'
  | 'Life Skills Education'
  | 'Sports and Physical Education'
  | 'Business Studies'
  | 'Agriculture'
  // Junior Secondary - Optional
  | 'Visual Arts'
  | 'Performing Arts'
  | 'Home Science'
  | 'Computer Science'
  | 'Foreign Languages'
  | 'Kenyan Sign Language'
  | 'Indigenous Languages'
  // Senior School - Core
  | 'Community Service Learning'
  | 'Physical Education'
  // Senior School - Pathways
  | 'Physics'
  | 'Chemistry'
  | 'Biology'
  | 'History'
  | 'Geography'
  | 'Sports Science';


export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export type MajorLevel = 'Early Years Education' | 'Middle School' | 'Senior School';

export type SubLevel = 
  | 'Pre-Primary' 
  | 'Lower Primary' 
  | 'Upper Primary' 
  | 'Junior Secondary';

export type Grade = 
  | 'PP1' | 'PP2'
  | 'Grade 1' | 'Grade 2' | 'Grade 3' 
  | 'Grade 4' | 'Grade 5' | 'Grade 6' 
  | 'Grade 7' | 'Grade 8' | 'Grade 9' 
  | 'Grade 10' | 'Grade 11' | 'Grade 12';

export type UserRole = 'student' | 'teacher';
