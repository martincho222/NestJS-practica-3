import { BadRequestException, Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { CreateUserDto, LoginUserDto } from './dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from "bcrypt"
import { JwtPayload } from './interfaces/jwt-payload.interface';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService
  ) {}

  async create(createUserDto: CreateUserDto) {
    try {
      const { password, ...userData } = createUserDto;
      // Aquí iría la lógica para crear un usuario
      const user = this.userRepository.create({
        ...userData,
        password: bcrypt.hashSync(password, 10),
      });

      await this.userRepository.save(user);
      return {
      ...user,
      token: this.getJwtToken({id: user.id, email: user.email }),
    };
    } catch (error) {
      this.handleDBError(error);
    }
  }

  async login(loginUserDto: LoginUserDto) {
    const { email, password } = loginUserDto;
    const user = await this.userRepository.findOne({
      where: { email },
      select: {
        id: true,
        email: true,
        password: true,
        fullName: true,
        isActive: true,
        roles: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException("invalid credentials (email)");
    }
    if (!bcrypt.compareSync(password, user.password)) {
      throw new UnauthorizedException("invalid credentials (password)");
    }

    return {
      ...user,
      token: this.getJwtToken({ id: user.id, email: user.email, roles: user.roles }),
    }
  }

  async checkAuthStatus(user: User) {
    return {
      ...user,
      token: this.getJwtToken({ id: user.id, email: user.email, roles: user.roles }),
    }
  }

  private getJwtToken(payload: JwtPayload) {
    // Aquí iría la lógica para generar un JWT
    const token = this.jwtService.sign(payload);
    return token;

  }

  private handleDBError(error: any): never {
    // Aquí iría la lógica para manejar errores de la base de datos
    if (error.code === '23505') {
      throw new BadRequestException(error.detail);
    }
    throw new InternalServerErrorException('Error en la base de datos');
  }

}
