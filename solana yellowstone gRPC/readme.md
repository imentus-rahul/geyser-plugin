# Running the Yellowstone gRPC Geyser Plugin with Solana Test Validator

This guide explains how to build and run the [Yellowstone gRPC Geyser Plugin](https://github.com/rpcpool/yellowstone-grpc) locally with Solana's test validator, using a minimal configuration and exporting the necessary protobuf definitions for client consumption.

---

## 📦 Prerequisites

- Rust and Cargo (Install via [rustup.rs](https://rustup.rs))
- Solana CLI (Install via [Solana docs](https://docs.solana.com/cli/install-solana-cli-tools))
- Git

---

## 🚀 Setup Instructions

### 1. Clone the Yellowstone gRPC Plugin Repository

```bash
git clone https://github.com/rpcpool/yellowstone-grpc
cd yellowstone-grpc
```


### 2. Create a config.json File
Create a file named config.json in the root of the project with the following content:

{
  "libpath": "./target/release/libyellowstone_grpc_geyser.so",
  "grpc": {
    "address": "0.0.0.0:10000",
    "filters": {
      "accounts": {
      }
    }
  }
}

## This configuration enables the gRPC plugin to stream all account updates on port 10000.

## 4. Run Solana Test Validator with the Plugin
Start the Solana test validator and load the gRPC plugin:
```bash
solana-test-validator --reset --geyser-plugin-config config.json
```
## Copy these .proto files to your client project so you can generate gRPC client bindings.
find . -name "solana-storage.proto"
find . -name "geyser.proto"
