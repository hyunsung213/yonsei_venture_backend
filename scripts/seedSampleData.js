require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../src/config/db");
const { hashPassword } = require("../src/utils/password");

const User = require("../src/models/User");
const Team = require("../src/models/Team");
const Program = require("../src/models/Program");
const Registration = require("../src/models/Registration");
const Notice = require("../src/models/Notice");
const QA = require("../src/models/QA");
const Request = require("../src/models/Request");
const News = require("../src/models/News");
const Place = require("../src/models/Place");
const Comment = require("../src/models/Comment");
const Etc = require("../src/models/Etc");

const upsertBy = async (Model, filter, payload) =>
  Model.findOneAndUpdate(filter, payload, {
    new: true,
    upsert: true,
    setDefaultsOnInsert: true,
  });

const upsertUser = (email, payload) => upsertBy(User, { email }, { email, ...payload });
const makePhone = (middle, last) =>
  `010-${String(middle).padStart(4, "0")}-${String(last).padStart(4, "0")}`;

const run = async () => {
  await connectDB();

  const users = {};

  users.super = await upsertUser("admin@yonseiventure.test", {
    name: "Admin User",
    phone: "010-1111-1111",
    pwd: hashPassword("test1234"),
    isSocial: false,
    type: "super",
  });

  users.wave = await upsertUser("wave@yonseiventure.test", {
    name: "Wave User",
    phone: "010-2222-2222",
    studentId: "20250001",
    pwd: hashPassword("test1234"),
    isSocial: false,
    type: "wave",
  });

  users.general = await upsertUser("general@yonseiventure.test", {
    name: "General User",
    phone: "010-3333-3333",
    studentId: "20240001",
    pwd: hashPassword("test1234"),
    isSocial: false,
    type: "general",
  });

  users.extraA = await upsertUser("extra-a@yonseiventure.test", {
    name: "Extra User A",
    phone: "010-4444-4444",
    studentId: "20240002",
    pwd: hashPassword("test1234"),
    isSocial: false,
    type: "general",
  });

  users.extraB = await upsertUser("extra-b@yonseiventure.test", {
    name: "Extra User B",
    phone: "010-5555-5555",
    studentId: "20250002",
    pwd: hashPassword("test1234"),
    isSocial: false,
    type: "wave",
  });

  const teamTypeDefinitions = [
    { type: "innovative", prefix: "Innovative", userType: "general" },
    { type: "general1th", prefix: "General 1th", userType: "general" },
    { type: "general2th", prefix: "General 2th", userType: "general" },
    { type: "local1th", prefix: "Local 1th", userType: "wave" },
    { type: "local2th", prefix: "Local 2th", userType: "wave" },
  ];

  const seededTeams = {};

  for (let i = 0; i < teamTypeDefinitions.length; i += 1) {
    const definition = teamTypeDefinitions[i];

    for (let index = 1; index <= 2; index += 1) {
      const leaderEmail = `${definition.type}.leader${index}@yonseiventure.test`;
      const memberEmail = `${definition.type}.member${index}@yonseiventure.test`;

      const leader = await upsertUser(leaderEmail, {
        name: `${definition.prefix} Leader ${index}`,
        phone: makePhone(4100 + i * 20 + index, 1100 + index),
        studentId: `${definition.userType === "general" ? "2024" : "2025"}${String(i + 1).padStart(2, "0")}${String(index).padStart(2, "0")}1`,
        pwd: hashPassword("test1234"),
        isSocial: false,
        type: definition.userType,
      });

      const member = await upsertUser(memberEmail, {
        name: `${definition.prefix} Member ${index}`,
        phone: makePhone(5100 + i * 20 + index, 2100 + index),
        studentId: `${definition.userType === "general" ? "2024" : "2025"}${String(i + 1).padStart(2, "0")}${String(index).padStart(2, "0")}2`,
        pwd: hashPassword("test1234"),
        isSocial: false,
        type: definition.userType,
      });

      const teamName = `${definition.prefix} Team ${index}`;
      const team = await upsertBy(
        Team,
        { name: teamName },
        {
          name: teamName,
          describe: `Sample ${definition.type} team ${index}.`,
          imgs: `images/team/${definition.type}-team-${index}.jpg`,
          userId: [leader._id, member._id],
          type: definition.type,
        },
      );

      seededTeams[`${definition.type}-${index}`] = team;
    }
  }

  const programA = await upsertBy(
    Program,
    { title: "2026 Spring Startup Bootcamp" },
    {
      title: "2026 Spring Startup Bootcamp",
      content: "A sample bootcamp program for entrepreneurship teams.",
      startDate: new Date("2026-04-20T09:00:00.000Z"),
      endDate: new Date("2026-05-02T18:00:00.000Z"),
      capacity: 30,
      poster: "images/program/sample-program-a.jpg",
      files: [
        {
          url: "files/program/sample-program-guide.pdf",
          originalName: "sample-program-guide.pdf",
        },
      ],
      hashTags: ["startup", "bootcamp"],
    },
  );

  const programB = await upsertBy(
    Program,
    { title: "2026 Wave Demo Day" },
    {
      title: "2026 Wave Demo Day",
      content: "A sample demo day program for Wave participants.",
      startDate: new Date("2026-06-10T10:00:00.000Z"),
      endDate: new Date("2026-06-10T17:00:00.000Z"),
      capacity: 12,
      poster: "images/program/sample-program-b.jpg",
      files: [
        {
          url: "files/program/sample-demo-day.pdf",
          originalName: "sample-demo-day.pdf",
        },
      ],
      hashTags: ["wave", "demo-day"],
    },
  );

  const programC = await upsertBy(
    Program,
    { title: "2026 Prototype Lab" },
    {
      title: "2026 Prototype Lab",
      content: "A sample program focused on prototype building.",
      startDate: new Date("2026-07-01T10:00:00.000Z"),
      endDate: new Date("2026-07-10T17:00:00.000Z"),
      capacity: 20,
      poster: "images/program/sample-program-c.jpg",
      files: [
        {
          url: "files/program/sample-prototype-lab.pdf",
          originalName: "sample-prototype-lab.pdf",
        },
      ],
      hashTags: ["prototype", "lab"],
    },
  );

  const programD = await upsertBy(
    Program,
    { title: "2026 Global Scale-up" },
    {
      title: "2026 Global Scale-up",
      content: "A sample global scaling support program.",
      startDate: new Date("2026-08-05T10:00:00.000Z"),
      endDate: new Date("2026-08-15T17:00:00.000Z"),
      capacity: 25,
      poster: "images/program/sample-program-d.jpg",
      files: [
        {
          url: "files/program/sample-global-scaleup.pdf",
          originalName: "sample-global-scaleup.pdf",
        },
      ],
      hashTags: ["global", "scaleup"],
    },
  );

  await upsertBy(
    Registration,
    { programId: programA._id, userId: users.general._id },
    {
      programId: programA._id,
      userId: users.general._id,
      status: "pending",
    },
  );

  await upsertBy(
    Registration,
    { programId: programA._id, userId: users.wave._id },
    {
      programId: programA._id,
      userId: users.wave._id,
      status: "approved",
    },
  );

  await upsertBy(
    Registration,
    { programId: programB._id, userId: users.wave._id },
    {
      programId: programB._id,
      userId: users.wave._id,
      status: "pending",
    },
  );

  await upsertBy(
    Registration,
    { programId: programC._id, userId: users.extraA._id },
    {
      programId: programC._id,
      userId: users.extraA._id,
      status: "pending",
    },
  );

  await upsertBy(
    Registration,
    { programId: programD._id, userId: users.extraB._id },
    {
      programId: programD._id,
      userId: users.extraB._id,
      status: "approved",
    },
  );

  const notice = await upsertBy(
    Notice,
    { title: "2026 Startup Center Maintenance Notice" },
    {
      title: "2026 Startup Center Maintenance Notice",
      content: "This is a sample notice for maintenance scheduling.",
      hashTags: ["notice", "maintenance"],
      files: [
        {
          url: "files/notice/sample-maintenance.pdf",
          originalName: "sample-maintenance.pdf",
        },
      ],
      isWave: false,
    },
  );

  await upsertBy(
    Notice,
    { title: "2026 Prototype Support Notice" },
    {
      title: "2026 Prototype Support Notice",
      content: "Support information for prototype-related applications.",
      hashTags: ["notice", "prototype"],
      files: [
        {
          url: "files/notice/prototype-support.pdf",
          originalName: "prototype-support.pdf",
        },
      ],
      isWave: false,
    },
  );

  await upsertBy(
    Notice,
    { title: "2026 Wave Community Notice" },
    {
      title: "2026 Wave Community Notice",
      content: "Wave-only announcement sample.",
      hashTags: ["notice", "wave"],
      files: [
        {
          url: "files/notice/wave-community.pdf",
          originalName: "wave-community.pdf",
        },
      ],
      isWave: true,
    },
  );

  const qa = await upsertBy(
    QA,
    { title: "How do I join the bootcamp?" },
    {
      title: "How do I join the bootcamp?",
      content: "I want to know the application process for the bootcamp.",
      state: "대기",
      isOpen: true,
      isWave: false,
      userId: users.general._id,
    },
  );

  const qaWave = await upsertBy(
    QA,
    { title: "Wave program eligibility?" },
    {
      title: "Wave program eligibility?",
      content: "Question about eligibility for the wave track.",
      state: "답변완료",
      isOpen: true,
      isWave: true,
      userId: users.wave._id,
    },
  );

  const qaPrivate = await upsertBy(
    QA,
    { title: "Private account setup issue" },
    {
      title: "Private account setup issue",
      content: "Private QA sample with password protection.",
      state: "대기",
      isOpen: false,
      pwd: "4321",
      isWave: false,
      userId: users.extraA._id,
    },
  );

  const request = await upsertBy(
    Request,
    { title: "Sample Meeting Room Request" },
    {
      title: "Sample Meeting Room Request",
      content: "We would like to reserve a meeting room for investor prep.",
      use: "prototype",
      cost: 150000,
      files: [
        {
          url: "files/request/sample-room-request.pdf",
          originalName: "sample-room-request.pdf",
        },
      ],
      state: "검토중",
      pwd: "1234",
      teamId: seededTeams["innovative-1"]._id,
    },
  );

  const requestPromotion = await upsertBy(
    Request,
    { title: "Sample Promotion Request" },
    {
      title: "Sample Promotion Request",
      content: "Promotion request sample for external campaign support.",
      use: "promotion",
      cost: 250000,
      files: [
        {
          url: "files/request/promotion-request.pdf",
          originalName: "promotion-request.pdf",
        },
      ],
      state: "검토중",
      pwd: "5678",
      teamId: seededTeams["general1th-1"]._id,
    },
  );

  await upsertBy(
    News,
    { title: "Yonsei Venture Sample News" },
    {
      title: "Yonsei Venture Sample News",
      content: "A sample news article for the venture center.",
      imgs: ["images/news/sample-news.jpg"],
      url: "https://example.com/news/yonsei-venture-sample",
    },
  );

  await upsertBy(
    News,
    { title: "Prototype Demo News" },
    {
      title: "Prototype Demo News",
      content: "A sample article about prototype demo day.",
      imgs: ["images/news/prototype-demo.jpg"],
      url: "https://example.com/news/prototype-demo",
    },
  );

  await upsertBy(
    News,
    { title: "Wave Community News" },
    {
      title: "Wave Community News",
      content: "A sample article for the wave community.",
      imgs: ["images/news/wave-community.jpg"],
      url: "https://example.com/news/wave-community",
    },
  );

  await upsertBy(
    Place,
    { name: "Conference Room A" },
    {
      name: "Conference Room A",
      describe: "Sample meeting space for up to 12 people.",
      imgs: ["images/place/sample-room-a.jpg", "images/place/sample-room-a-2.jpg"],
    },
  );

  await upsertBy(
    Place,
    { name: "Maker Space B" },
    {
      name: "Maker Space B",
      describe: "Sample maker space for prototype work.",
      imgs: ["images/place/maker-space-b.jpg"],
    },
  );

  await upsertBy(
    Place,
    { name: "Wave Lounge" },
    {
      name: "Wave Lounge",
      describe: "Sample space for wave team collaboration.",
      imgs: ["images/place/wave-lounge.jpg"],
    },
  );

  await upsertBy(
    Comment,
    { qaId: qa._id, userId: users.super._id, comment: "Please check the program page and apply online." },
    {
      qaId: qa._id,
      userId: users.super._id,
      comment: "Please check the program page and apply online.",
    },
  );

  await upsertBy(
    Comment,
    { qaId: qaWave._id, userId: users.super._id, comment: "Wave eligibility details are available on the program page." },
    {
      qaId: qaWave._id,
      userId: users.super._id,
      comment: "Wave eligibility details are available on the program page.",
    },
  );

  await upsertBy(
    Comment,
    { requestId: requestPromotion._id, userId: users.super._id, comment: "Promotion request is under review." },
    {
      requestId: requestPromotion._id,
      userId: users.super._id,
      comment: "Promotion request is under review.",
    },
  );

  await upsertBy(
    Comment,
    { requestId: request._id, userId: users.super._id, comment: "Your request is under review." },
    {
      requestId: request._id,
      userId: users.super._id,
      comment: "Your request is under review.",
    },
  );

  await upsertBy(
    Etc,
    { where: "history" },
    {
      where: "history",
      data: {
        title: "Sample History",
        items: ["2024 Center launched", "2025 Wave program started"],
      },
    },
  );

  await upsertBy(
    Etc,
    { where: "vision" },
    {
      where: "vision",
      data: {
        title: "Sample Vision",
        description: "Support student founders with practical programs and space.",
      },
    },
  );

  await upsertBy(
    Etc,
    { where: "greetings-short" },
    {
      where: "greetings-short",
      data: {
        title: "Short Greeting",
        paragraphs: ["Welcome to the center."],
      },
    },
  );

  await upsertBy(
    Etc,
    { where: "contact" },
    {
      where: "contact",
      data: {
        title: "Contact",
        phone: "033-760-5018",
        address: "학생회관 2층 201호",
      },
    },
  );

  console.log("Sample data inserted successfully.");
  console.log("Seed users:");
  console.log("- admin@yonseiventure.test / test1234 / super");
  console.log("- wave@yonseiventure.test / test1234 / wave");
  console.log("- general@yonseiventure.test / test1234 / general");
  console.log("Seed teams:");
  console.log("- 2 teams each for innovative, general1th, general2th, local1th, local2th");
  console.log("Additional sample data inserted for all collections except team.");
};

run()
  .catch((error) => {
    console.error("Failed to seed sample data:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.connection.close();
  });
