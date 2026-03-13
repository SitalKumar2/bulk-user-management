const fs = require("fs");

const users = [];

for (let i = 1; i <= 5000; i++) {

  users.push({
    fullName: "User " + i,
    email: `user${i}@test.com`,
    phone: `900000${1000 + i}`,
    walletBalance: 0,
    isBlocked: false,
    kycStatus: "Pending",
    deviceInfo: {
      ipAddress: "192.168.1." + i,
      deviceType: "Mobile",
      os: "Android"
    }
  });

}

fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

console.log("5000 users generated in users.json");