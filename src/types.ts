export type AcademicLevelCode = 'kindergarten' | 'primary' | 'jss' | 'ss';

export interface AcademicLevel {
  code: AcademicLevelCode;
  title: string;
  subtitle: string;
  ageGroup: string;
  focusArea: string;
  shortDesc: string;
  fullDesc: string;
  curriculumHighlights: string[];
  facilityFocus: string[];
  color: string;
  badge: string;
}

export type EventCategory = 'all' | 'academic' | 'exam' | 'holiday' | 'community';

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  category: Exclude<EventCategory, 'all'>;
  desc: string;
  urgent: boolean;
  time?: string;
  location?: string;
}

export interface GalleryPost {
  id: string;
  platform: 'instagram' | 'facebook';
  type: 'gallery' | 'community' | 'sports' | 'academic';
  caption: string;
  likes: number;
  comments: number;
  date: string;
  image: string;
}

export interface EnrollmentState {
  // Step 1: Student Details
  studentFirstName: string;
  studentLastName: string;
  dateOfBirth: string;
  gender: string;
  levelApplied: AcademicLevelCode;
  
  // Step 2: Parent Details
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  residentialAddress: string;

  // Step 3: Supporting Docs / Declarations
  agreedToTerms: boolean;
  medicalConditions: string;
  previousSchool: string;
}

export interface PortalStudentInfo {
  name: string;
  gradeLevel: string;
  admissionNo: string;
  attendanceRate: number;
  overallGpa: string;
}

export interface PortalGrade {
  subject: string;
  score: number;
  grade: string;
  remarks: string;
}

export interface PortalAttendanceRecord {
  date: string;
  status: 'Present' | 'Absent' | 'Late' | 'Excused';
  notes: string;
}

export interface PortalFeeSegment {
  title: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'pending';
}
