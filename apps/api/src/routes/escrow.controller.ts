import { Body, Controller, Headers, Post } from '@nestjs/common';

@Controller('webhooks/escrow')
export class EscrowController {
  @Post()
  handle(@Headers('x-escrow-signature') sig: string, @Body() body: any) {
    // TODO: verify signature (keep keys in Secrets Manager)
    console.log('Escrow webhook:', sig, body?.event);
    return { ok: true };
  }
}
