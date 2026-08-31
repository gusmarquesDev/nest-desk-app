import { ConflictException, Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from './entities/user.entity.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';


@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async upsertFromToken(payload: { id: string; email: string; name: string; roles: string[] }): Promise<void> {
    const role = (['ADMIN', 'AGENT', 'CUSTOMER'] as UserRole[])
      .find((r) => payload.roles.includes(r)) ?? UserRole.CUSTOMER;
    await this.userRepo.upsert(
      { id: payload.id, email: payload.email, name: payload.name ?? payload.email.split('@')[0], role },
      ['id'],
    );
  }

  async ensureIsAgent(id: string): Promise<void> {
  const user = await this.findOne(id); // já lança 404 se não existir
  if (user.role !== UserRole.AGENT) {
    throw new BadRequestException('O responsável precisa ser um agente.');
  }
}

  async create(dto: CreateUserDto): Promise<User> {
    const exists = await this.userRepo.findOne({ where: { email: dto.email } });
    if (exists) throw new ConflictException('E-mail já cadastrado.');
    const user = this.userRepo.create(dto);
    return this.userRepo.save(user);
  }

  findAll(): Promise<User[]> {
    return this.userRepo.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userRepo.findOne({ where: { id } });
    if (!user) throw new NotFoundException(`Usuário ${id} não encontrado.`);
    return user;
  }

  async update(id: string, dto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);
    Object.assign(user, dto);
    return this.userRepo.save(user);
  }

  async remove(id: string): Promise<void> {
    const user = await this.findOne(id);
    await this.userRepo.remove(user);
  }
}