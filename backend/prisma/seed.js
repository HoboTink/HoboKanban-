import { PrismaClient, CardCategory, CardStatus } from '@prisma/client';
const prisma = new PrismaClient();
const BOARD_ID = 'bootstrap-board';
const userSeed = [
    { email: 'jamie@konbon.test', name: 'Jamie' },
    { email: 'sam@konbon.test', name: 'Sam' },
    { email: 'taylor@konbon.test', name: 'Taylor' },
    { email: 'morgan@konbon.test', name: 'Morgan' },
    { email: 'riley@konbon.test', name: 'Riley' }
];
const boardSeed = {
    id: BOARD_ID,
    name: 'KonBon Operational Overview',
    description: 'Pilot board bridging facilities, automation, water, and engineering teams.',
    columns: [
        {
            id: 'BACKLOG',
            name: 'Backlog',
            position: 1,
            cards: [
                {
                    id: 'card-1',
                    title: 'Baseline facility walkthrough',
                    summary: 'Schedule updated mechanical walkthrough for Building A.',
                    body: '',
                    category: CardCategory.BUILDING,
                    status: CardStatus.BACKLOG,
                    priority: 2,
                    tags: ['facility', 'inspection'],
                    ownerEmail: 'jamie@konbon.test'
                },
                {
                    id: 'card-2',
                    title: 'Automation firmware audit',
                    summary: 'Compile PLC firmware revisions and map against current standards.',
                    body: '',
                    category: CardCategory.AUTOMATION,
                    status: CardStatus.BACKLOG,
                    priority: 3,
                    tags: ['audit'],
                    ownerEmail: 'sam@konbon.test'
                }
            ]
        },
        {
            id: 'IN_PROGRESS',
            name: 'In Progress',
            position: 2,
            cards: [
                {
                    id: 'card-3',
                    title: 'Purified water loop sanitization',
                    summary: 'Executing sanitization cycle for PW Loop 2; verify conductivity logs after cycle.',
                    body: '',
                    category: CardCategory.PURIFIED_WATER,
                    status: CardStatus.IN_PROGRESS,
                    priority: 5,
                    tags: ['sanitization'],
                    ownerEmail: 'taylor@konbon.test'
                }
            ]
        },
        {
            id: 'REVIEW',
            name: 'Review',
            position: 3,
            cards: [
                {
                    id: 'card-4',
                    title: 'BMS alert tuning',
                    summary: 'Review updated Building Management System alert thresholds.',
                    body: '',
                    category: CardCategory.SYSTEM,
                    status: CardStatus.REVIEW,
                    priority: 1,
                    tags: ['bms', 'alerts'],
                    ownerEmail: 'morgan@konbon.test'
                }
            ]
        },
        {
            id: 'COMPLETE',
            name: 'Complete',
            position: 4,
            cards: [
                {
                    id: 'card-5',
                    title: 'Engineering change EC-2217',
                    summary: 'Closed out EC-2217 for automated valve assemblies; pending documentation upload.',
                    body: '',
                    category: CardCategory.ENGINEERING,
                    status: CardStatus.COMPLETE,
                    priority: 4,
                    tags: ['change-control'],
                    ownerEmail: 'riley@konbon.test'
                }
            ]
        }
    ]
};
function mapColumn(column) {
    return {
        id: column.id,
        name: column.name,
        position: column.position,
        cards: {
            create: column.cards.map((card) => mapCard(card))
        }
    };
}
function mapCard(card) {
    return {
        id: card.id,
        title: card.title,
        summary: card.summary,
        body: card.body,
        status: card.status,
        priority: card.priority,
        category: card.category,
        tags: card.tags,
        owner: card.ownerEmail
            ? {
                connect: {
                    email: card.ownerEmail
                }
            }
            : undefined
    };
}
async function main() {
    await prisma.user.createMany({
        data: userSeed,
        skipDuplicates: true
    });
    await prisma.board.upsert({
        where: { id: boardSeed.id },
        update: {
            name: boardSeed.name,
            description: boardSeed.description,
            columns: {
                deleteMany: {},
                create: boardSeed.columns.map((column) => mapColumn(column))
            }
        },
        create: {
            id: boardSeed.id,
            name: boardSeed.name,
            description: boardSeed.description,
            columns: {
                create: boardSeed.columns.map((column) => mapColumn(column))
            }
        }
    });
    console.info('Seeded KonBon operational board with demo data.');
}
main()
    .catch((error) => {
    console.error('Failed to seed data', error);
    process.exitCode = 1;
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map