import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Req,
  Headers,
} from '@nestjs/common';
import { IncomingHttpHeaders } from 'http';
import { AuthService } from './auth.service';
import {
  CreateUserDto,
  LoginUserDto,
  AuthResponseDto,
  AuthStatusResponseDto,
  PrivateRouteResponseDto,
  RoleProtectedRouteResponseDto,
} from './dto';
import { AuthGuard } from '@nestjs/passport';
import { User } from './entities/user.entity';
import { RawHeaders, GetUser, Auth } from './decorators';
import { UserRoleGuard } from './guards/user-role/user-role.guard';
import { RoleProtected } from './decorators/role-protected.decorator';
import { ValidRoles } from './interfaces';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';


@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiBody({ type: CreateUserDto })
  @ApiResponse({ status: 201, description: 'User registered successfully.', type: AuthResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 500, description: 'Internal Server Error.' })
  create(@Body() createUserDto: CreateUserDto) {
    return this.authService.create(createUserDto);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login with email and password' })
  @ApiBody({ type: LoginUserDto })
  @ApiResponse({ status: 201, description: 'User logged in successfully.', type: AuthResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  @ApiResponse({ status: 500, description: 'Internal Server Error.' })
  login(@Body() loginUserDto: LoginUserDto) {
    // Aquí iría la lógica para el login
    return this.authService.login(loginUserDto);
  }

  @Get('check-status')
  @ApiOperation({ summary: 'Validate JWT and return authenticated user' })
  @ApiBearerAuth()
  @ApiResponse({ status: 200, description: 'Auth status checked successfully.', type: AuthStatusResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  @ApiResponse({ status: 500, description: 'Internal Server Error.' })
  @Auth()
  checkAuthStatus(@GetUser() user: User) {
    return this.authService.checkAuthStatus(user);
  }

  @Get('private')
  @ApiOperation({ summary: 'Private route with request context details' })
  @ApiBearerAuth()
  @ApiResponse({ status: 200, description: 'Private route response.', type: PrivateRouteResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  @UseGuards(AuthGuard())
  testingPrivateRoute(
    @Req() request: Express.Request,
    @GetUser() user: User,
    @GetUser('email') userEmail: string,
    @RawHeaders() rawHeaders: string[],
    @Headers() headers: IncomingHttpHeaders,
  ) {
    return {
      ok: true,
      message:
        'This is a private route, you should be authenticated to see this',
      user,
      userEmail,
      rawHeaders,
    };
  }

  @Get('private2')
  @ApiOperation({ summary: 'Private route restricted to admin and superUser roles' })
  @ApiBearerAuth()
  @ApiResponse({ status: 200, description: 'Private route response.', type: RoleProtectedRouteResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  @RoleProtected(ValidRoles.superUser, ValidRoles.admin)
  @UseGuards(AuthGuard(), UserRoleGuard)
  privateRoute2(@GetUser() user: User) {
    return {
      ok: true,
      user,
    };
  }

  @Get('private3')
  @ApiOperation({ summary: 'Private route restricted to admin role' })
  @ApiBearerAuth()
  @ApiResponse({ status: 200, description: 'Private route response.', type: RoleProtectedRouteResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  @Auth(ValidRoles.admin)
  privateRoute3(@GetUser() user: User) {
    return {
      ok: true,
      user,
    };
  }
}
