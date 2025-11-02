import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import * as speakeasy from 'speakeasy';
import * as QRCode from 'qrcode';

import { UsersService } from '../users/users.service';
import { RefreshTokenEntity } from './entities/refresh-token.entity';
import { UserEntity } from '../users/entities/user.entity';
import { LoginDto, RegisterDto, RefreshTokenDto, EnableMfaDto, VerifyMfaDto } from './dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(RefreshTokenEntity)
    private refreshTokenRepo: Repository<RefreshTokenEntity>,
    @InjectRepository(UserEntity)
    private userRepo: Repository<UserEntity>,
    private usersService: UsersService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return null;
    }

    const { password: _, ...result } = user;
    return result;
  }

  async register(registerDto: RegisterDto) {
    const existingUser = await this.usersService.findByEmail(registerDto.email);
    if (existingUser) {
      throw new BadRequestException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(
      registerDto.password,
      this.configService.get<number>('BCRYPT_ROUNDS') || 10,
    );

    const user = await this.usersService.create({
      ...registerDto,
      password: hashedPassword,
    });

    const { password: _, ...result } = user;
    return result;
  }

  async login(user: any, ipAddress?: string, userAgent?: string) {
    if (user.mfaEnabled) {
      return {
        requiresMfa: true,
        tempToken: this.generateTempToken(user.id),
      };
    }

    return this.generateTokens(user, ipAddress, userAgent);
  }

  async verifyMfa(verifyMfaDto: VerifyMfaDto, ipAddress?: string, userAgent?: string) {
    const userId = this.verifyTempToken(verifyMfaDto.tempToken);
    const user = await this.usersService.findById(userId);

    if (!user || !user.mfaSecret) {
      throw new UnauthorizedException('Invalid MFA setup');
    }

    const isValid = speakeasy.totp.verify({
      secret: user.mfaSecret,
      encoding: 'base32',
      token: verifyMfaDto.code,
      window: 2,
    });

    if (!isValid) {
      throw new UnauthorizedException('Invalid MFA code');
    }

    return this.generateTokens(user, ipAddress, userAgent);
  }

  async enableMfa(userId: string): Promise<{ secret: string; qrCode: string }> {
    const user = await this.usersService.findById(userId);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const secret = speakeasy.generateSecret({
      name: `${this.configService.get('MFA_ISSUER')} (${user.email})`,
      length: 32,
    });

    await this.userRepo.update(userId, { mfaTempSecret: secret.base32 });

    const qrCode = await QRCode.toDataURL(secret.otpauth_url!);

    return {
      secret: secret.base32,
      qrCode,
    };
  }

  async confirmMfa(userId: string, code: string): Promise<void> {
    const user = await this.usersService.findById(userId);
    if (!user || !user.mfaTempSecret) {
      throw new BadRequestException('MFA setup not initiated');
    }

    const isValid = speakeasy.totp.verify({
      secret: user.mfaTempSecret,
      encoding: 'base32',
      token: code,
      window: 2,
    });

    if (!isValid) {
      throw new BadRequestException('Invalid MFA code');
    }

    await this.userRepo.update(userId, {
      mfaSecret: user.mfaTempSecret,
      mfaTempSecret: null,
      mfaEnabled: true,
    });
  }

  async disableMfa(userId: string, code: string): Promise<void> {
    const user = await this.usersService.findById(userId);
    if (!user || !user.mfaSecret) {
      throw new BadRequestException('MFA not enabled');
    }

    const isValid = speakeasy.totp.verify({
      secret: user.mfaSecret,
      encoding: 'base32',
      token: code,
      window: 2,
    });

    if (!isValid) {
      throw new BadRequestException('Invalid MFA code');
    }

    await this.userRepo.update(userId, {
      mfaSecret: null,
      mfaTempSecret: null,
      mfaEnabled: false,
    });
  }

  async refreshTokens(refreshTokenDto: RefreshTokenDto, ipAddress?: string, userAgent?: string) {
    const tokenEntity = await this.refreshTokenRepo.findOne({
      where: { token: refreshTokenDto.refreshToken, revoked: false },
      relations: ['user'],
    });

    if (!tokenEntity || tokenEntity.expiresAt < new Date()) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    await this.refreshTokenRepo.update(tokenEntity.id, { revoked: true });

    return this.generateTokens(tokenEntity.user, ipAddress, userAgent);
  }

  async logout(userId: string, refreshToken: string): Promise<void> {
    await this.refreshTokenRepo.update(
      { userId, token: refreshToken },
      { revoked: true },
    );
  }

  private async generateTokens(user: any, ipAddress?: string, userAgent?: string) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    
    const accessToken = this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(payload, {
      secret: this.configService.get<string>('REFRESH_TOKEN_SECRET'),
      expiresIn: this.configService.get<string>('REFRESH_TOKEN_EXPIRES_IN'),
    });

    const expiresIn = this.configService.get<string>('REFRESH_TOKEN_EXPIRES_IN') || '30d';
    const daysMatch = expiresIn.match(/(\d+)d/);
    const days = daysMatch ? parseInt(daysMatch[1]) : 30;
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + days);

    await this.refreshTokenRepo.save({
      token: refreshToken,
      userId: user.id,
      expiresAt,
      ipAddress,
      userAgent,
    });

    await this.userRepo.update(user.id, { lastLoginAt: new Date() });

    return {
      accessToken,
      refreshToken,
      expiresIn: this.configService.get<string>('JWT_EXPIRES_IN'),
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
    };
  }

  private generateTempToken(userId: string): string {
    return this.jwtService.sign({ sub: userId, temp: true }, { expiresIn: '5m' });
  }

  private verifyTempToken(token: string): string {
    try {
      const payload = this.jwtService.verify(token);
      if (!payload.temp) {
        throw new UnauthorizedException('Invalid token');
      }
      return payload.sub;
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}

