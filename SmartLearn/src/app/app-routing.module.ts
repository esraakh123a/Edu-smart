import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeComponent } from "./components/home/home.component";
import { CourseDetailsComponent } from "./components/course-details/course-details.component";
import { CheckoutComponent } from "./components/checkout/checkout.component";
import { LoginComponent } from "./components/login/login.component";
import { RegisterComponent } from "./components/register/register.component";
import { PaymentSuccessComponent } from "./components/payment-success/payment-success.component";
import { PackageComponent } from "./components/package/package.component";
import { PackageDetailsComponent } from "./components/package-details/package-details.component";
import { InstructorStatusComponent } from "./components/instructor-status/instructor-status.component";
import { DashboardComponent } from "./components/dashboard/dashboard.component";
import { DashboardInstructorComponent } from "./components/dashboard-instructor/dashboard-instructor.component";
import { DashboardApproveCoursesComponent } from "./components/dashboard-approve-courses/dashboard-approve-courses.component";
import { DashboardOverviewComponent } from "./components/dashboard-overview/dashboard-overview.component";
import { DashboardInstructorDetailComponent } from "./components/dashboard-instructor-detail/dashboard-instructor-detail.component";
import { DashboardCourseDetailsComponent } from "./components/dashboard-course-details/dashboard-course-details.component";
import { DashboardAddUserComponent } from "./components/dashboard-add-user/dashboard-add-user.component";
import { UsersManagementComponent } from "./components/users-management/users-management.component";
import { CoursesListComponent } from "./components/courses-list/courses-list.component";
import { MessagesComponent } from "./components/massage/massage.component";
import { CourseCreateComponent } from "./components/create-course/create-course.component";
import { LessonComponent } from "./components/lesson/lesson.component";
import { InstructorDashboardComponent } from "./components/instructor-dashboard/instructor-dashboard.component";
import { DashbordUserComponent } from "./components/dashbord-user/dashbord-user.component";
import { authLoginGuard} from "./guard/user/student-guard.guard";
import { UnauthorizedComponent } from "./components/unauthorized/unauthorized.component";
import { ProfileComponent } from "./components/profile/profile.component";
import { CoursesManagementComponent } from "./components/courses-management/courses-management.component";
import { UserDetailsComponent } from "./components/user-details/user-details.component";

const routes: Routes = [
  {
    path: "",
    component: HomeComponent
  },
  {
    path: "home",
    component: HomeComponent
  },
  {
    path: "courses-list",
    component: CoursesListComponent
  },
  {
    path: "course-details/:id",
    component: CourseDetailsComponent
  },
  {
    path: "checkout/:id",
    component: CheckoutComponent,
    canActivate: [authLoginGuard],
    data: { role: 'student' },
  },
  {
    path: "payment-success",
    component: PaymentSuccessComponent,
    canActivate: [authLoginGuard],
    data: { role: 'student' },
  },
  {
    path: "login",
    component: LoginComponent,
    canActivate: [authLoginGuard],
  },
  {
    path: "register",
    component: RegisterComponent,
    canActivate: [authLoginGuard],
  },
  {
    path: "packages",
    component: PackageComponent
  },
  {
    path: "package-details/:id",
    component: PackageDetailsComponent
  },
  {
    path: "instructor-status",
    component: InstructorStatusComponent
  },
  { 
    path: "dashboard",
    component: DashboardComponent,
    canActivate: [authLoginGuard],
    data: { role: 'admin' },
    children: [
      { path: "", redirectTo: "overview", pathMatch: "full" }, // default child
      { path: "overview", component: DashboardOverviewComponent },
      { path: "instructor", component: DashboardInstructorComponent },
      { path: "approve-courses", component: DashboardApproveCoursesComponent },
    ],
  },
  {
    path: "instructor-detail/:id",
    component: DashboardInstructorDetailComponent,
    canActivate: [authLoginGuard],
    data: { role: 'admin' },
  },
  {
    path: "course-approve/:id",
    component: DashboardCourseDetailsComponent,
    canActivate: [authLoginGuard],
    data: { role: 'admin' },
  },
  {
    path: "add-user",
    component: DashboardAddUserComponent,
    canActivate: [authLoginGuard],
    data: { role: 'admin' },
  },
  {
    path: "users-management",
    component: UsersManagementComponent,
    canActivate: [authLoginGuard],
    data: { role: 'admin' },
  },
  {
    path: "user-details/:id",
    component: UserDetailsComponent,
    canActivate: [authLoginGuard],
    data: { role: 'admin' },
  },
  {
    path: "courses-management",
    component: CoursesManagementComponent,
    canActivate: [authLoginGuard],
    data: { role: 'student' },
  },
  {
    path: "messages/:conversationId",
    component: MessagesComponent,
  },
  {
    path: "create-course",
    component: CourseCreateComponent,
    canActivate: [authLoginGuard],
    data: { role: 'instructor' },
  },
  {
    path: "lesson/:id",
    component: LessonComponent,
    canActivate: [authLoginGuard],
    data: { role: 'instructor' },
  },
  {
    path: "instructor-dashboard",
    component: InstructorDashboardComponent,
    canActivate: [authLoginGuard],
    data: { role: 'instructor' },
  },
  {
    path: "dashboard-user",   // عدلت التسمية
    component: DashbordUserComponent,
    canActivate: [authLoginGuard],
    data: { role: 'student' },
  },
  {
    path: "messages",   // عدلت التسمية
    component: MessagesComponent,
  },
  {
    path: "profile",
    component: ProfileComponent,
  },
  {
    path: "unauthorized",
    component: UnauthorizedComponent,
    canActivate: [authLoginGuard],
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
