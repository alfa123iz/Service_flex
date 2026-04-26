// db.js
const { MongoClient } = require('mongodb');

const uri = 'mongodb://localhost:27017/ServiveFlex26_DB'
const dbName = 'myDatabase';

let db;

async function connectToDB() {
  if (db) return db;
  const client = new MongoClient(uri);
  await client.connect();
  console.log('Connected to MongoDB');
  db = client.db(dbName);
  return db;
}

async function getDB() {
  if (!db) throw new Error('Database not connected. Call connectToDB first.');
  return db;
}

module.exports = { connectToDB, getDB };