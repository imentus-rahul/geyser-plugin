import grpc from "@grpc/grpc-js";
import path from "path";
import { loadSync } from "@grpc/proto-loader";
import bs58 from "bs58";
import { createTableIfNotExists, saveAccountUpdate } from "./accountUpdate.js";

// Load the .proto file
const PROTO_PATH = path.resolve("./geyser.proto");
const packageDefinition = loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});
const protoDescriptor = grpc.loadPackageDefinition(packageDefinition);

// Access the Geyser service
const geyserService = protoDescriptor.geyser.Geyser;

// Create the client
const client = new geyserService(
  "localhost:10000",
  grpc.credentials.createInsecure()
);

// Ping method to test connectivity
client.Ping({ count: 1 }, (error, response) => {
  if (error) {
    console.error("Ping Error:", error);
  } else {
    console.log("Ping Response:", response);
  }
});

// GetLatestBlockhash test
// client.GetLatestBlockhash({}, (error, response) => {
//   if (error) {
//     console.error("Blockhash Error:", error);
//   } else {
//     console.log("Latest Blockhash:", response);
//   }
// });

// Ensure the table exists before setting up the stream
createTableIfNotExists()
  .then(() => {
    // Setup subscription stream (correct: bidirectional streaming)
    const stream = client.Subscribe();

    // Listen to responses
    stream.on("data", (response) => {
      console.log("Received Update:", response);

      if (response.account) {
        const acc = response.account.account;
        console.log("🚀 ~ stream.on ~ acc:", acc);
        const pubkey = bs58.encode(acc.pubkey); // Extract pubkey from the account data
        console.log("🚀 ~ stream.on ~ pubkey:", pubkey);
        const txnSignature = bs58.encode(acc.txn_signature); // Extract txnSignature
        console.log("🚀 ~ stream.on ~ txnSignature:", txnSignature);

        // Save account update, including the transfer amount in lamports and SOL
        saveAccountUpdate(pubkey, txnSignature);
      }
    });

    stream.on("end", () => {
      console.log("Stream ended.");
    });

    stream.on("error", (error) => {
      console.error("Stream error:", error);
    });

    // Correct subscription message — write to the stream!
    stream.write({
      accounts: {
        default: {
          account: [
            "Bb54DknuMsAJqUnYPcLB6gn3Zh2aEvyHo6wmGfcBLcQi", // Replace with a real active account
          ],
        },
      },
      commitment: "finalized",
    });
  })
  .catch((err) => {
    console.error("Error while ensuring table creation:", err);
  });
