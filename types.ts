
export enum View {
  Splash = 'splash',
  Courses = 'courses',
  Students = 'students',
  Agenda = 'agenda',
  Settings = 'settings'
}

export interface Course {
  id: string;
  name: string;
  section: string;
  studentsCount: number;
  schedule: string;
  color: string;
}

export interface Student {
  id: string;
  name: string;
  address: string;
  birthDate: string;
  phone: string;
  email: string;
  medicalNotes: string;
  photoUrl: string;
}
