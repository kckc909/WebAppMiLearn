import { Module } from '@nestjs/common';
import { XpModule } from './xp/xp.module.js';

@Module({
  imports: [XpModule],
  exports: [XpModule],
})
export class GamificationModule {}
