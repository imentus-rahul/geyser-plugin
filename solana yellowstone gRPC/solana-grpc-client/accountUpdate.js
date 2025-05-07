import dbClient from './db.js';  // Import the database client

// Function to create the table if it doesn't exist
const createTableIfNotExists = () => {
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS account_updates (
      id SERIAL PRIMARY KEY,           -- Unique identifier for each row
      pubkey TEXT NOT NULL,            -- The public key
      txn_signature TEXT NOT NULL,     -- The transaction signature
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP  -- Timestamp when the record is created
    );
  `;
  
  return dbClient.query(createTableQuery)
    .then((res) => {
      console.log('Table created or already exists.');
    })
    .catch((err) => {
      console.error('Error creating table:', err);
    });
};

// Function to save account update into the database
const saveAccountUpdate = (pubkey, txnSignature) => {
  // Convert lamports to SOL (1 SOL = 1,000,000,000 lamports)
//   const solAmount = lamports / 1000000000;

//   const solAmount = lamports / 1_000_000_000;
//   console.log("🚀 ~ stream.on ~ solAmount:", solAmount);
  
  // Insert account update into the table
  const query = 'INSERT INTO account_updates(pubkey, txn_signature) VALUES($1, $2)';
  const values = [pubkey, txnSignature,];
  
  return dbClient.query(query, values)
    .then((res) => {
      console.log('Saved to DB:', pubkey, txnSignature,);
    })
    .catch((err) => {
      console.error('Failed to insert into DB:', err);
    });
};

// Export the functions for use in other files
export { createTableIfNotExists, saveAccountUpdate };
