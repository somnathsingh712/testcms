const cron = require("node-cron");
const OTP = require("../models/otp.model");

// Runs every hour
cron.schedule("1 * * * *", async () => {
             
  console.log("Running OTP cleanup job...");

  const now = new Date();

  await OTP.deleteMany({ expiresAt: { $lt: now } });

  console.log("Expired OTPs removed");
});


//          *  *  *  *  *
 //         |  |  |  |  |
 //         |  |  |  |  | Day of week
 //         |  |  |  |  month
  //        |  |  | day of month
  //        |  | Hours [0-23]
  //        | Minutes  [0-59]