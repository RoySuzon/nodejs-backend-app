const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  // Clear existing records
  await prisma.userProfile.deleteMany();
  await prisma.user.deleteMany();

  // Static users with profiles
  const users = [
    {
      email: "alice@example.com",
      name: "Alice Johnson",
      profile: {
        bio: "Alice is a product manager who loves UX design and collaboration.",
      },
    },
    {
      email: "bob@example.com",
      name: "Bob Smith",
      profile: {
        bio: "Bob is a backend developer specializing in Node.js and Prisma ORM.",
      },
    },
    {
      email: "charlie@example.com",
      name: "Charlie Brown",
      profile: {
        bio: "Charlie is a data scientist passionate about AI and big data.",
      },
    },
    {
      email: "diana@example.com",
      name: "Diana Prince",
      profile: {
        bio: "Diana is a mobile app developer focusing on Flutter and Dart.",
      },
    },
    {
      email: "eve@example.com",
      name: "Eve Adams",
      profile: {
        bio: "Eve is a cybersecurity specialist with experience in pentesting.",
      },
    },
    {
      email: "frank@example.com",
      name: "Frank Castle",
      profile: {
        bio: "Frank is a DevOps engineer skilled in Docker and Kubernetes.",
      },
    },
    {
      email: "grace@example.com",
      name: "Grace Lee",
      profile: {
        bio: "Grace is a frontend engineer who enjoys working with React and Vue.",
      },
    },
    {
      email: "harry@example.com",
      name: "Harry Potter",
      profile: {
        bio: "Harry is a software tester with expertise in automation frameworks.",
      },
    },
    {
      email: "ivy@example.com",
      name: "Ivy Green",
      profile: {
        bio: "Ivy is a UX/UI designer with a passion for accessibility and inclusivity.",
      },
    },
    {
      email: "jack@example.com",
      name: "Jack Daniels",
      profile: {
        bio: "Jack is a full-stack developer who loves TypeScript and GraphQL.",
      },
    },
  ];

  for (const u of users) {
    await prisma.user.create({
      data: {
        email: u.email,
        name: u.name,
        UserProfile: {
          create: {
            bio: u.profile.bio,
          },
        },
      },
    });
  }

  console.log("✅ 10 users with profiles seeded successfully!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
