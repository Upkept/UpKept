import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';

@Controller('projects')
export class QuotesController {
  @Post(':id/quotes')
  submitQuote(@Param('id') id: string, @Body() dto: any) {
    // TODO: persist quote
    return { projectId: id, quoteId: 'q_' + Date.now(), status: 'PENDING', ...dto };
  }

  @Patch('/quotes/:id')
  editQuote(@Param('id') id: string, @Body() dto: any) {
    // TODO: update quote
    return { quoteId: id, status: 'PENDING', ...dto };
  }

  @Post('/quotes/:id/accept')
  acceptQuote(@Param('id') id: string) {
    // TODO: mark approved and create escrow transaction
    return { quoteId: id, status: 'APPROVED' };
  }

  @Get(':id')
  getProject(@Param('id') id: string) {
    return { id, title: 'Example Project', city: 'Kelowna', trade: 'Roofing' };
  }
}
