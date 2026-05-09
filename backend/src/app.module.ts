import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';

import { PrismaModule } from './prisma.module.js';
import { PrismaService } from './prisma.service.js';
import { JwtAuthMiddleware } from './middleware/jwt-auth.middleware.js';

// Shared modules
import { UploadModule } from './modules/upload/upload.module.js';
import { MailModule } from './modules/shared/mail/mail.module.js';

// Identity modules
import { UsersModule } from './modules/identity/users/users.module.js';
import { UserProfilesModule } from './modules/identity/user-profiles/user-profiles.module.js';
import { AuthModule } from './modules/identity/auth/auth.module.js';
import { VerificationsModule } from './modules/identity/verifications/verifications.module.js';
import { EmailVerificationModule } from './modules/identity/email-verification/email-verification.module.js';

// Course modules
import { CoursesModule } from './modules/courses/courses/courses.module.js';
import { CategoriesModule } from './modules/courses/course-categories/categories.module.js';
import { CourseReviewLogsModule } from './modules/courses/course-review-logs/course-review-logs.module.js';
import { SectionsModule } from './modules/courses/sections/sections.module.js';
import { LessonsModule } from './modules/courses/lessons/lessons.module.js';
import { InstructorsModule } from './modules/courses/instructors/instructors.module.js';

// Assessment modules
import { ExamsModule } from './modules/assessments/exams/exams.module.js';
import { QuestionsModule } from './modules/assessments/questions/questions.module.js';
import { ExamSubmissionsModule } from './modules/assessments/quiz_attempts/quiz_attempts.module.js';
import { ReviewsModule } from './modules/assessments/reviews/reviews.module.js';

// Learning modules
import { EnrollmentsModule } from './modules/learning/enrollments/enrollments.module.js';
import { ProgressModule } from './modules/learning/lesson-progress/progress.module.js';
import { CertificatesModule } from './modules/learning/certificates/certificates.module.js';

// Commerce modules
import { CartModule } from './modules/commerce/carts/cart.module.js';
import { cart_itemsModule } from './modules/commerce/cart-items/cart-items.module.js';
import { invoicesModule } from './modules/commerce/invoices/invoices.module.js';
import { invoice_detailsModule } from './modules/commerce/invoice-details/invoice-details.module.js';
import { couponsModule } from './modules/commerce/coupons/coupons.module.js';

// Communication modules
import { NotificationsModule } from './modules/communication/notifications/notifications.module.js';
import { LessonDiscussionsModule } from './modules/communication/lesson-discussions/lesson-discussions.module.js';

// Gamification modules
import { XpModule } from './modules/gamification/xp/xp.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    ScheduleModule.forRoot(),
    PrismaModule,
    MailModule,
    UploadModule,
    // Identity
    UsersModule,
    UserProfilesModule,
    AuthModule,
    VerificationsModule,
    EmailVerificationModule,
    // Courses
    CoursesModule,
    CategoriesModule,
    CourseReviewLogsModule,
    SectionsModule,
    LessonsModule,
    InstructorsModule,
    // Assessments
    ExamsModule,
    QuestionsModule,
    ExamSubmissionsModule,
    ReviewsModule,
    // Learning
    EnrollmentsModule,
    ProgressModule,
    // LearningPathsModule, // Disabled - table will be removed
    CertificatesModule,
    // Commerce
    CartModule,
    cart_itemsModule,
    invoicesModule,
    invoice_detailsModule,
    couponsModule,
    // Communication
    NotificationsModule,
    LessonDiscussionsModule,
    // Gamification
    XpModule,
  ],
  controllers: [],
  providers: [PrismaService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtAuthMiddleware)
      .forRoutes('*'); // Apply to all routes
  }
}
