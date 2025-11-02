const config = {
  env: process.env.NODE_ENV || "development",
  port: 3000,
  jwtSecret: "YOUR_secret_key", // hardcoded for now
  mongoUri:
    "mongodb+srv://nsarava8_db_user:mW441b1wpEt3A58b@cluster0.nwxsqwb.mongodb.net/Skeleton?retryWrites=true&w=majority&appName=Cluster0",
};

export default config;