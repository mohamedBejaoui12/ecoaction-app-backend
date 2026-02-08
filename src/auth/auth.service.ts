import { BadRequestException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt';
import { use } from 'passport';

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwt: JwtService
    ){}

    async register(fullName: string, email:string, password:string){
        const existingUser = await this.usersService.findByEmail(email.trim().toLowerCase());
        if(existingUser) throw new BadRequestException('Email already in use');

        const passwordHash = await bcrypt.hash(password,10);
        const user = await this.usersService.createUser({fullName,email: email.trim().toLowerCase(),passwordHash})
        return this.signUser(user.id, user.email,user.fullName);

    }


    async login(email:string, password:string){
        const user = await this.usersService.findByEmail(email.trim().toLowerCase());
        if(!user) throw new BadRequestException('Invalid credentials');

        const ok = await bcrypt.compare(password, user.passwordHash);
        if(!ok) throw new BadRequestException('Invalid credentials');

        return this.signUser(user.id, user.email,user.fullName);
    }

    private async signUser(userId: string, email:string, fullName:string){
        const accessToken = await this.jwt.signAsync({
            sub:userId,
            email,
            fullName
        });
        return {
            accessToken,
            usesr:{
                id:userId,
                email,
                fullName
            }
        }
        
    }


}
