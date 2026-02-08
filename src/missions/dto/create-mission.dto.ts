import { IsDateString, IsIn, IsInt, IsString, Min } from 'class-validator';
import * as missionEntity from '../mission.entity';

const categories: missionEntity.MissionCategory[] = ['BEACH_CLEANUP', 'TREE_PLANTING', 'ZERO_WASTE_WORKSHOP'];

export class CreateMissionDto {
  @IsString()
  title!: string;

  @IsString()
  description!: string;

  @IsIn(categories)
  category!: missionEntity.MissionCategory;

  @IsString()
  location!: string;

  @IsDateString()
  date!: string;

  @IsInt()
  @Min(1)
  capacity!: number;
}
