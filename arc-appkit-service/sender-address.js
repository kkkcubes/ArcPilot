import { privateKeyToAccount } from "viem/accounts";
import dotenv from "dotenv";

dotenv.config();

const account = privateKeyToAccount(process.env.PRIVATE_KEY);

console.log("================================");
console.log("Sender Address:");
console.log(account.address);
console.log("================================");