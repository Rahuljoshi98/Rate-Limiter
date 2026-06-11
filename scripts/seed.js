import fs from "node:fs/promises";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

const seedsDirectory = path.join(import.meta.dirname, "seeds");

const loadSeeds = async () => {
  const files = await fs.readdir(seedsDirectory);
  const seedFiles = files.filter((file) => file.endsWith(".js")).sort();

  return Promise.all(
    seedFiles.map(async (file) => {
      const module = await import(`./seeds/${file}`);

      if (!module.name || !module.run) {
        throw new Error(`${file} must export name and run`);
      }

      return {
        file,
        name: module.name,
        description: module.description || "",
        run: module.run,
      };
    }),
  );
};

const selectSeed = async (seeds) => {
  if (seeds.length === 0) {
    throw new Error("No seed files found");
  }

  console.log("\nAvailable seeds:\n");
  seeds.forEach((seed, index) => {
    const details = seed.description ? ` - ${seed.description}` : "";
    console.log(`${index + 1}. ${seed.name}${details}`);
  });

  const rl = readline.createInterface({ input, output });
  const answer = await rl.question("\nSelect seed number to run: ");
  rl.close();

  const selectedIndex = Number(answer.trim()) - 1;
  const selectedSeed = seeds[selectedIndex];

  if (!selectedSeed) {
    throw new Error("Invalid seed selection");
  }

  return selectedSeed;
};

const seed = async () => {
  try {
    const seeds = await loadSeeds();
    const selectedSeed = await selectSeed(seeds);

    await mongoose.connect(process.env.DB_URI);
    await selectedSeed.run();

    console.log(`\n${selectedSeed.name} seed completed successfully`);
  } catch (error) {
    console.error("\nSeed failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seed();
