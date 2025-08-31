import { Component, EventEmitter, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CoursesService } from 'src/app/services/courses.service';

@Component({
  selector: 'app-course-create',
  templateUrl: './create-course.component.html',
  styleUrls: ['./create-course.component.css']
})
export class CourseCreateComponent implements OnInit {
  courseForm!: FormGroup;
  close = new EventEmitter<boolean>();
  showModal: boolean = true;
  

  categories = ['Frontend', 'Backend', 'AI'];
  levels = ['Beginner', 'Intermediate', 'Advanced'];

  constructor(private fb: FormBuilder, private router: Router, private courseService: CoursesService) {}

  ngOnInit(): void {
    this.courseForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      category: ['', Validators.required],
      level: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      duration: [1, [Validators.required, Validators.min(1)]],
      videoUrl: ['', Validators.required],
      videoFile: ['', Validators.required],
      instructorID: ['', Validators.required],
      type: ['course', Validators.required],
    });
  }

  onSubmit() {
    if (this.courseForm.valid) {
      console.log("Form Data:", this.courseForm.value); // Debug عشان تتأكدي إنه بيتبعت
      this.courseService.createCourse(this.courseForm.value).subscribe({
        next: (res) => {
          console.log('Course created successfully:', res);
          this.showModal = false;   // يقفل المودال
          this.close.emit(true);    // يبلغ الأب
        },
        error: (err) => {
          console.error('Error creating course:', err);
        }
      });
    } else {
      console.warn("Form invalid"); // لو فيه مشكلة في الفالديشن
    }
  }
  
  closeModal() {
    this.showModal = false;  // هنا يقفل المودال فعليًا
    this.close.emit(false);
  }
  
}
