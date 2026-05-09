import {
	Controller,
	Get,
	Post,
	Put,
	Param,
	Body,
	Query,
	Request,
	UnauthorizedException
} from '@nestjs/common';
import { InstructorsService } from './instructors.service.js';
import {
	CreateInstructorCourseDto,
	UpdateInstructorCourseDto,
	GetInstructorCoursesDto,
	GetCourseStudentsDto
} from './instructors.dto.js';

@Controller('api/instructors')
export class InstructorsController {
	constructor(private readonly instructorsService: InstructorsService) { }

	@Get('dashboard')
	async getDashboard(@Request() req) {
		if (!req.user || !req.user.sub) {
			throw new UnauthorizedException('User not authenticated');
		}
		return this.instructorsService.getInstructorDashboard(req.user.sub);
	}

	@Get('courses')
	async getCourses(
		@Request() req,
		@Query() query: GetInstructorCoursesDto
	) {
		if (!req.user || !req.user.sub) {
			throw new UnauthorizedException('User not authenticated');
		}
		return this.instructorsService.getInstructorCourses(
			req.user.sub,
			query.include_stats
		);
	}

	@Post('courses')
	async createCourse(
		@Request() req,
		@Body() createCourseDto: CreateInstructorCourseDto
	) {
		if (!req.user || !req.user.sub) {
			throw new UnauthorizedException('User not authenticated');
		}
		const created = await this.instructorsService.createCourse(req.user.sub, createCourseDto);
		return {
			success: true,
			message: 'Course created successfully',
			data: created
		};
	}

	@Put('courses/:courseId')
	async updateCourse(
		@Request() req,
		@Param('courseId') courseId: number,
		@Body() updateCourseDto: UpdateInstructorCourseDto
	) {
		if (!req.user || !req.user.sub) {
			throw new UnauthorizedException('User not authenticated');
		}
		const updated = await this.instructorsService.updateCourse(req.user.sub, courseId, updateCourseDto);
		return {
			success: true,
			message: 'Course updated successfully',
			data: updated
		};
	}

	@Post('courses/:courseId/submit')
	async submitCourseForReview(
		@Request() req,
		@Param('courseId') courseId: number
	) {
		if (!req.user || !req.user.sub) {
			throw new UnauthorizedException('User not authenticated');
		}
		return this.instructorsService.submitCourseForReview(req.user.sub, courseId);
	}

	@Get('courses/:courseId/students')
	async getCourseStudents(
		@Request() req,
		@Param('courseId') courseId: number,
		@Query() query: GetCourseStudentsDto
	) {
		if (!req.user || !req.user.sub) {
			throw new UnauthorizedException('User not authenticated');
		}
		return this.instructorsService.getCourseStudents(
			req.user.sub,
			courseId,
			query.page,
			query.limit
		);
	}

	@Get('courses/:courseId/analytics')
	async getCourseAnalytics(
		@Request() req,
		@Param('courseId') courseId: number
	) {
		if (!req.user || !req.user.sub) {
			throw new UnauthorizedException('User not authenticated');
		}
		return this.instructorsService.getCourseAnalytics(req.user.sub, courseId);
	}
}
