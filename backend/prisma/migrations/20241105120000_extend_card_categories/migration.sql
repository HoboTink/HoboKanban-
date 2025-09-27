-- Extend CardCategory enum to align with Action Tracker departments
ALTER TYPE "CardCategory" ADD VALUE 'ENGINEERING_SYSTEMS';
ALTER TYPE "CardCategory" ADD VALUE 'PROPERTY_MGMT';
ALTER TYPE "CardCategory" ADD VALUE 'RELIABILITY';
ALTER TYPE "CardCategory" ADD VALUE 'ALL_SITES';
ALTER TYPE "CardCategory" ADD VALUE 'PEOPLE';
ALTER TYPE "CardCategory" ADD VALUE 'RH_PW';
ALTER TYPE "CardCategory" ADD VALUE 'GENERAL';
