const http = require("http");

function checkServer() {
  return new Promise((resolve, reject) => {
    http
      .get("http://localhost:3000/", (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          if (data.includes("Chat server running")) resolve(true);
          else reject(new Error("Unexpected response"));
        });
      })
      .on("error", reject);
  });
}

checkServer()
  .then(() => {
    console.log("✅ Server responded");
    process.exit(0);
  })
  .catch((err) => {
    console.error("❌ Server test failed:", err.message);
    process.exit(1);
  });
