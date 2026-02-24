import { MigrationInterface, QueryRunner } from "typeorm";

export class Migracion11771889039449 implements MigrationInterface {
    name = 'Migracion11771889039449'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."users_role_enum" AS ENUM('ADMIN', 'USER')`);
        await queryRunner.query(`CREATE TABLE "users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "is_active" boolean NOT NULL DEFAULT true, "name" character varying(255) NOT NULL, "email" character varying(255) NOT NULL, "password" character varying(255) NOT NULL, "role" "public"."users_role_enum" NOT NULL DEFAULT 'USER', "position" character varying(255) NOT NULL, "department" character varying(255) NOT NULL, "photo_url" character varying(255), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "employee" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "is_active" boolean NOT NULL DEFAULT true, "name" character varying NOT NULL, "email" character varying NOT NULL, "document_id" character varying NOT NULL, "department" character varying NOT NULL, "position" character varying NOT NULL, "photo_url" character varying, "face_descriptor" double precision array, "registered_at" TIMESTAMP NOT NULL DEFAULT now(), "last_attendance" TIMESTAMP, "user_id" uuid, CONSTRAINT "UQ_817d1d427138772d47eca048855" UNIQUE ("email"), CONSTRAINT "UQ_3d42008c12e986e37ee3bdebbd2" UNIQUE ("document_id"), CONSTRAINT "PK_3c2bc72f03fd5abbbc5ac169498" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."attendance_records_type_enum" AS ENUM('ENTRY', 'EXIT')`);
        await queryRunner.query(`CREATE TYPE "public"."attendance_records_method_enum" AS ENUM('FACIAL', 'MANUAL')`);
        await queryRunner.query(`CREATE TYPE "public"."attendance_records_status_enum" AS ENUM('ONTIME', 'LATE', 'ABSENT', 'EARLY')`);
        await queryRunner.query(`CREATE TABLE "attendance_records" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "is_active" boolean NOT NULL DEFAULT true, "employee_id" character varying NOT NULL, "type" "public"."attendance_records_type_enum" NOT NULL DEFAULT 'ENTRY', "method" "public"."attendance_records_method_enum" NOT NULL DEFAULT 'FACIAL', "status" "public"."attendance_records_status_enum" NOT NULL DEFAULT 'ONTIME', "timestamp" TIMESTAMP NOT NULL, "confidence" double precision NOT NULL DEFAULT '0', "notes" text, "employeeId" uuid, CONSTRAINT "PK_946920332f5bc9efad3f3023b96" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "recognition_logs" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "is_active" boolean NOT NULL DEFAULT true, "matched" boolean NOT NULL, "confidence" double precision, "distance" double precision, "employee_id" uuid, "ip_address" character varying, "employeeId" uuid, CONSTRAINT "PK_ad84c683229f807b9e957404935" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "employee" ADD CONSTRAINT "FK_f61258e58ed35475ce1dba03797" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "attendance_records" ADD CONSTRAINT "FK_2f86d1ade33d4dbc029e216904a" FOREIGN KEY ("employeeId") REFERENCES "employee"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "recognition_logs" ADD CONSTRAINT "FK_e87ae1170983ce8f95ce444aa37" FOREIGN KEY ("employeeId") REFERENCES "employee"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "recognition_logs" DROP CONSTRAINT "FK_e87ae1170983ce8f95ce444aa37"`);
        await queryRunner.query(`ALTER TABLE "attendance_records" DROP CONSTRAINT "FK_2f86d1ade33d4dbc029e216904a"`);
        await queryRunner.query(`ALTER TABLE "employee" DROP CONSTRAINT "FK_f61258e58ed35475ce1dba03797"`);
        await queryRunner.query(`DROP TABLE "recognition_logs"`);
        await queryRunner.query(`DROP TABLE "attendance_records"`);
        await queryRunner.query(`DROP TYPE "public"."attendance_records_status_enum"`);
        await queryRunner.query(`DROP TYPE "public"."attendance_records_method_enum"`);
        await queryRunner.query(`DROP TYPE "public"."attendance_records_type_enum"`);
        await queryRunner.query(`DROP TABLE "employee"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TYPE "public"."users_role_enum"`);
    }

}
