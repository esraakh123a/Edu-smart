import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Lesson } from 'src/app/models/lesson';
import { LessonService } from 'src/app/services/lesson.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-lesson',
  templateUrl: './lesson.component.html',
  styleUrls: ['./lesson.component.css']
})
export class LessonComponent implements OnInit {
  courseContent: Lesson[] = [];     // مصفوفة لتخزين محتوى الكورس (الدروس)
  selectedItem?: Lesson;            // الدرس الحالي المختار

  constructor(
    private lessonService: LessonService, // خدمة جلب الدروس من الـ API
    private sanitizer: DomSanitizer ,     // لتأمين روابط الفيديو قبل عرضها
    private route: ActivatedRoute,        // للحصول على باراميتر الـ id من الرابط
    private router: Router ,               // للتوجيه لصفحة الشهادة
 private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const courseId = this.route.snapshot.paramMap.get('id');

    if (courseId) {
      this.lessonService.getLessonsByCourseId(courseId).subscribe({
        next: (res) => {
          // تخزين الدروس وإضافة property جديد لكل درس لتتبع المشاهدة
          this.courseContent = res.map(lesson => ({ ...lesson, watched: false }));
          if (res.length > 0) {
            this.selectedItem = this.courseContent[0]; // تعيين أول درس كافتراضي
          }
        },
        error: (err) => console.error(err)
      });
    }
  }

  getSafeUrl(url: string): SafeResourceUrl {
    const videoId = this.getYoutubeId(url);
    return this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${videoId}`);
  }

  getYoutubeId(url: string): string | null {
    if (!url) return null;
    const vMatch = url.match(/v=([^&]+)/);
    if (vMatch) return vMatch[1];
    const shortMatch = url.match(/youtu\.be\/([^?]+)/);
    if (shortMatch) return shortMatch[1];
    return null;
  }

  selectItem(item: Lesson) {
    this.selectedItem = item;
  }

  // علامة انتهاء مشاهدة الدرس (mp4 أو YouTube API لاحقًا)

onVideoEnded(lesson: Lesson) {
  setTimeout(() => {
    lesson.watched = true;
    this.cdr.detectChanges();   // تحديث يدوي
  },30000);
}

  // دالة تتحقق إذا كل الدروس تم مشاهدتها
  allLessonsWatched(): boolean {
    console.log("esraa");
    return this.courseContent.every(lesson => lesson.watched);
  }



  // التوجيه لصفحة الشهادة
  goToCertificate() {
    const courseId = this.route.snapshot.paramMap.get('id');
    if (courseId) {
      this.router.navigate(['/certificate', courseId]);
     }
   }
}
