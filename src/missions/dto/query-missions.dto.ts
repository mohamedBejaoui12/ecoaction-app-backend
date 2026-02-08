import { IsIn, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';
import * as missionEntity from '../mission.entity';

const categories: missionEntity.MissionCategory[] = ['BEACH_CLEANUP', 'TREE_PLANTING', 'ZERO_WASTE_WORKSHOP'];

export class QueryMissionsDto {
  @IsOptional()
  @IsIn(categories)
  category?: missionEntity.MissionCategory;

  @IsOptional()
  @IsString()
  q?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number;
}
