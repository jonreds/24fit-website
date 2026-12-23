-- Tabella lead (lista Founder sedi in arrivo).
-- Equivalente al model `leads` in prisma/schema.prisma.
-- Solo additivo: crea una tabella nuova, non tocca le esistenti.
-- Esecuzione: npx prisma db execute --file prisma/sql/2026-12-23-create-leads.sql
CREATE TABLE IF NOT EXISTS `leads` (
  `id` INTEGER NOT NULL AUTO_INCREMENT,
  `nome` VARCHAR(100) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `telefono` VARCHAR(20) NULL,
  `sede` VARCHAR(50) NOT NULL DEFAULT 'viadana',
  `fonte` VARCHAR(255) NULL,
  `consenso` BOOLEAN NOT NULL DEFAULT false,
  `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

  INDEX `idx_lead_sede`(`sede`),
  INDEX `idx_lead_created`(`created_at`),
  UNIQUE INDEX `uniq_lead_email_sede`(`email`, `sede`),
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
