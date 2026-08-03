import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

describe('AuthService', () => {
  let service: AuthService;
  let userRepository: { findOne: jest.Mock };
  let jwtService: { sign: jest.Mock };

  beforeEach(async () => {
    userRepository = {
      findOne: jest.fn(),
    };

    jwtService = {
      sign: jest.fn().mockReturnValue('signed-token'),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: getRepositoryToken(User),
          useValue: userRepository,
        },
        {
          provide: JwtService,
          useValue: jwtService,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should return the user roles in the login response', async () => {
    const passwordHash = bcrypt.hashSync('123456', 10);

    userRepository.findOne.mockImplementation(async ({ select }) => {
      if (select?.roles) {
        return {
          id: 'user-1',
          email: 'test@example.com',
          password: passwordHash,
          fullName: 'Test User',
          roles: ['user', 'admin'],
        };
      }

      return {
        id: 'user-1',
        email: 'test@example.com',
        password: passwordHash,
      };
    });

    const result = await service.login({
      email: 'test@example.com',
      password: '123456',
    });

    expect(result.roles).toEqual(['user', 'admin']);
    expect(result.fullName).toBe('Test User');
    expect(result.token).toBe('signed-token');
  });
});
