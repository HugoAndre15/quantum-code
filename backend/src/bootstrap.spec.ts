import { Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';

@Module({})
class EmptyModule {}

// Les paquets NestJS doivent rester sur la même version : un écart entre
// common et core compile, mais empêche le serveur de démarrer.
describe('Démarrage de NestJS', () => {
  it('crée et initialise une application Express', async () => {
    const app = await NestFactory.create<NestExpressApplication>(EmptyModule, {
      logger: false,
    });
    await expect(app.init()).resolves.toBeDefined();
    await app.close();
  });
});
