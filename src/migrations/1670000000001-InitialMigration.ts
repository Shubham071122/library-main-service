import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialMigration1670000000001 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        // Users
        await queryRunner.query(`
            CREATE TYPE "user_role_enum" AS ENUM('ADMIN', 'STUDENT');
            CREATE TABLE "users" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "name" character varying NOT NULL,
                "email" character varying NOT NULL,
                "role" "user_role_enum" NOT NULL DEFAULT 'STUDENT',
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "UQ_email" UNIQUE ("email"),
                CONSTRAINT "PK_users" PRIMARY KEY ("id")
            )
        `);

        // Borrows
        await queryRunner.query(`
            CREATE TYPE "borrow_status_enum" AS ENUM('ISSUED', 'RETURNED');
            CREATE TABLE "borrows" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "userId" uuid NOT NULL,
                "bookId" uuid NOT NULL,
                "issueDate" TIMESTAMP NOT NULL DEFAULT now(),
                "returnDate" TIMESTAMP,
                "status" "borrow_status_enum" NOT NULL DEFAULT 'ISSUED',
                CONSTRAINT "PK_borrows" PRIMARY KEY ("id"),
                CONSTRAINT "FK_user_borrow" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "borrows"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TYPE "borrow_status_enum"`);
        await queryRunner.query(`DROP TYPE "user_role_enum"`);
    }
}
