import { Module } from '@nestjs/common';
import { HealthController } from '../routes/health.controller';
import { EscrowController } from '../routes/escrow.controller';
import { QuotesController } from '../routes/quotes.controller';

@Module({
  imports: [],
  controllers: [HealthController, EscrowController, QuotesController],
  providers: [],
})
export class AppModule {}
