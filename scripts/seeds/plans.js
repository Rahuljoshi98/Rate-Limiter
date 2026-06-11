import Plan from "../../src/models/plan.js";
import User from "../../src/models/user.js";

export const name = "plans";
export const description = "Seed default subscription plans";

const plans = [
  {
    name: "Free",
    max_api_keys: 1,
    max_policies: 1,
    price: "0.00",
    requests_per_minute: 60,
  },
  {
    name: "Pro",
    max_api_keys: 5,
    max_policies: 10,
    price: "9.99",
    requests_per_minute: 1000,
  },
  {
    name: "Enterprise",
    max_api_keys: 25,
    max_policies: 100,
    price: "49.99",
    requests_per_minute: 10000,
  },
];

export const run = async () => {
  await Promise.all(
    plans.map((plan) =>
      Plan.updateOne(
        { name: plan.name },
        {
          $set: plan,
          $setOnInsert: {
            createdAt: new Date(),
          },
        },
        { upsert: true }, // it will create or update the doc but if false then only update if the doc is present but not create new one
      ),
    ),
  );
};
