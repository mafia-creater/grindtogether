import { PrismaClient } from "@prisma/client";
import { Platform, Difficulty, Topic } from "../lib/generated/prisma/enums";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding problems...");

  const problems = [
    {
      title: "Two Sum",
      platform: Platform.LEETCODE,
      link: "https://leetcode.com/problems/two-sum/",
      difficulty: Difficulty.EASY,
      topic: Topic.ARRAY,
    },
    {
      title: "Valid Parentheses",
      platform: Platform.LEETCODE,
      link: "https://leetcode.com/problems/valid-parentheses/",
      difficulty: Difficulty.EASY,
      topic: Topic.STACK,
    },
    {
      title: "Binary Search",
      platform: Platform.LEETCODE,
      link: "https://leetcode.com/problems/binary-search/",
      difficulty: Difficulty.EASY,
      topic: Topic.BINARY_SEARCH,
    },
    {
      title: "Longest Substring Without Repeating Characters",
      platform: Platform.LEETCODE,
      link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
      difficulty: Difficulty.MEDIUM,
      topic: Topic.SLIDING_WINDOW,
    },
    {
      title: "Merge Intervals",
      platform: Platform.LEETCODE,
      link: "https://leetcode.com/problems/merge-intervals/",
      difficulty: Difficulty.MEDIUM,
      topic: Topic.GREEDY,
    },
    {
      title: "Climbing Stairs",
      platform: Platform.LEETCODE,
      link: "https://leetcode.com/problems/climbing-stairs/",
      difficulty: Difficulty.EASY,
      topic: Topic.DP,
    },
    {
      title: "Longest Common Subsequence",
      platform: Platform.LEETCODE,
      link: "https://leetcode.com/problems/longest-common-subsequence/",
      difficulty: Difficulty.MEDIUM,
      topic: Topic.DP,
    },
    {
      title: "Number of Islands",
      platform: Platform.LEETCODE,
      link: "https://leetcode.com/problems/number-of-islands/",
      difficulty: Difficulty.MEDIUM,
      topic: Topic.GRAPH,
    },
    {
      title: "N-Queens",
      platform: Platform.LEETCODE,
      link: "https://leetcode.com/problems/n-queens/",
      difficulty: Difficulty.HARD,
      topic: Topic.BACKTRACKING,
    },
  ];

  for (const problem of problems) {
    await prisma.problem.upsert({
      where: {
        platform_link: {
          platform: problem.platform,
          link: problem.link,
        },
      },
      update: {},
      create: problem,
    });
  }

  console.log("✅ Seed completed");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
