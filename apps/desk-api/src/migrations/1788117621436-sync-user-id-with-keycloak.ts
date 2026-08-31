import { MigrationInterface, QueryRunner } from "typeorm";

export class SyncUserIdWithKeycloak1788117621436 implements MigrationInterface {
    name = 'SyncUserIdWithKeycloak1788117621436'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ALTER COLUMN "id" DROP DEFAULT`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ALTER COLUMN "id" SET DEFAULT uuid_generate_v4()`);
    }

}
