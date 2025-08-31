export interface Enrollment {
    _id: string;
    studentId: string;
    courseId?: {
      _id: string;
      title: string;
      coverImageURL: string;
      instructorId: {
        _id: string;
        name: string;
      }
    };
    progress: number; // نسبة التقدم
  }