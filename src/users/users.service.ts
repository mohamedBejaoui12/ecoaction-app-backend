import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
constructor(
    @InjectRepository(User) private readonly userRepo : Repository<User>,
){}

findByEmail(email: string):Promise<User | null>{
    return this.userRepo.findOne({where:{email}});
}
findById(id: string) {
  return this.userRepo.findOne({ where: { id } });
}



createUser(data: Pick<User, 'email' | 'fullName' | 'passwordHash'>): Promise<User>{
    const user = this.userRepo.create({
        email: data.email.trim().toLowerCase(),
        fullName: data.fullName.trim(),
        passwordHash: data.passwordHash,
    });
    return this.userRepo.save(user);
    }

}
