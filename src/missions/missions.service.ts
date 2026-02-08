import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Mission } from './mission.entity';
import { QueryMissionsDto } from './dto/query-missions.dto';
import { CreateMissionDto } from './dto/create-mission.dto';

@Injectable()
export class MissionsService {
  constructor(
    @InjectRepository(Mission) private readonly repo: Repository<Mission>,
  ) {}

  async list(query: QueryMissionsDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;

    const where: any = {};
    if (query.category) where.category = query.category;

    // recherche simple (title/location)
    if (query.q) {
      // TypeORM: on fait un OR via array de where
      const q = `%${query.q}%`;
      const [items, total] = await this.repo.findAndCount({
        where: [
          { ...where, title: ILike(q) },
          { ...where, location: ILike(q) },
        ],
        order: { date: 'ASC' },
        skip: (page - 1) * limit,
        take: limit,
      });
      return { items, total, page, limit };
    }

    const [items, total] = await this.repo.findAndCount({
      where,
      order: { date: 'ASC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    return { items, total, page, limit };
  }

  get(id: string) {
    return this.repo.findOne({ where: { id } });
  }

  async create(dto: CreateMissionDto) {
    const mission = this.repo.create({
      title: dto.title.trim(),
      description: dto.description.trim(),
      category: dto.category,
      location: dto.location.trim(),
      date: new Date(dto.date),
      capacity: dto.capacity,
    });
    return this.repo.save(mission);
  }

  async seedIfEmpty() {
    const count = await this.repo.count();
    if (count > 0) return;

    await this.repo.save([
      this.repo.create({
        title: 'Nettoyage plage - La Marsa',
        description: 'Collecte de déchets + tri.',
        category: 'BEACH_CLEANUP',
        location: 'La Marsa',
        date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        capacity: 30,
      }),
      this.repo.create({
        title: "Plantation d'arbres - Ariana",
        description: 'Plantation + arrosage + sensibilisation.',
        category: 'TREE_PLANTING',
        location: 'Ariana',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        capacity: 25,
      }),
    ]);
  }
}
