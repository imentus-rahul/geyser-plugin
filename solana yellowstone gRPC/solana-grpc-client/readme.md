# Solana Yellowstone gRPC Client with Database Integration

This project demonstrates how to consume Solana blockchain data using the [Yellowstone gRPC plugin](https://github.com/rpcpool/yellowstone-grpc) and persist it in a database. It is built to work with a locally running `solana-test-validator` and uses the Yellowstone gRPC protocol buffers to fetch real-time account updates from the Solana blockchain.

---

## 🔧 Prerequisites

- Node.js (v16 or later recommended)
- npm
- Local instance of `solana-test-validator`
- Git
- PostgreSQL or any compatible SQL database

---

## 📦 Setup Instructions

1. **Clone the repository**

   ```bash
   git clone https://github.com/imentus-rahul/geyser-plugin
   
   cd geyser-plugin/solana\ yellowstone\ gRPC/solana-grpc-client

   ```

2. **Install dependencies**

   ```bash
   npm install

   ```

3. **Start the gRPC client**

   ```bash
   npm start

   ```

##  📁 Project Structure

solana-grpc-client/
│
├── grpc-client.js         # gRPC client logic to stream data from Yellowstone
├── accountUpdate.js       # Handles database insert/update logic for account data
├── db.js                  # Sets up the database connection
├── solana-storage.proto   # Protobuf definitions (copied from Yellowstone gRPC repo)
├── geyser.proto           # Protobuf definitions (copied from Yellowstone gRPC repo)
├── package.json           # Project metadata and dependencies
└── README.md              # Project documentation


## ⚙️ How It Works

grpc-client.js: Connects to the Yellowstone gRPC server and listens for real-time updates.

solana-storage.proto and geyser.proto: Define the data schema used by Yellowstone for gRPC communication.

accountUpdate.js: Parses incoming data and persists it to a database.

db.js: Manages the PostgreSQL database connection using a Node.js client like pg.