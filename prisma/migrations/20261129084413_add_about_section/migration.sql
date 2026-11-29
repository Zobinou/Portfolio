-- CreateTable
CREATE TABLE "About" (
    "id" TEXT NOT NULL DEFAULT 'main',
    "badge" TEXT NOT NULL DEFAULT 'About Me',
    "titlePrefix" TEXT NOT NULL,
    "titleHighlight" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "highlightTitle" TEXT NOT NULL,
    "highlightDescription" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "About_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AboutStat" (
    "id" TEXT NOT NULL,
    "aboutId" TEXT NOT NULL,
    "icon" TEXT NOT NULL DEFAULT 'Code2',
    "value" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "AboutStat_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "AboutStat" ADD CONSTRAINT "AboutStat_aboutId_fkey" FOREIGN KEY ("aboutId") REFERENCES "About"("id") ON DELETE CASCADE ON UPDATE CASCADE;
