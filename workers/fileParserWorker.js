const { parentPort, workerData } = require("worker_threads");
const fs = require("fs");
const {parse} = require('csv-parse');;
const path = require("path");
// const csv = require("csv-parse/lib/sync");
const xlsx = require("xlsx");
const mongoose = require("mongoose");

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/insurance_db";
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const Agent = require("../models/Agents");
const User = require("../models/User");
const Account = require("../models/Account");
const Category = require("../models/Category");
const Carrier = require("../models/Carrier");
const Policy = require("../models/Policy");

async function parseFile(filePath, originalName) {
  const ext = path.extname(originalName).toLowerCase();
  let records = [];
  if (ext === ".csv") {
    const content = fs.readFileSync(filePath, "utf8");
    // records = csv(content, { columns: true, skip_empty_lines: true });
    records = parse(content, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
    });
  } else if (ext === ".xlsx" || ext === ".xls") {
    const wb = xlsx.readFile(filePath);
    const sheetName = wb.SheetNames[0];
    records = xlsx.utils.sheet_to_json(wb.Sheets[sheetName]);
  } else {
    throw new Error("Unsupported file type");
  }

  const insertedCounts = {
    agents: 0,
    users: 0,
    accounts: 0,
    categories: 0,
    carriers: 0,
    policies: 0,
  };
  console.log('records :>> ', records);
  if (records.length ){
    for (const row of records) {
      // Agent
      if (row.agent) {
        await Agent.findOneAndUpdate(
          { name: row.agent },
          { name: row.agent },
          { upsert: true, new: true }
        );
        insertedCounts.agents++;
      }
  
      // User mapping (csv has 'firstname')
      const userData = {
        firstName: row.firstname || row.firstName || "",
        lastName: row.lastname || row.lastName || "",
        dob: row.dob ? new Date(row.dob) : null,
        address: row.address || "",
        phone: row.phone || "",
        state: row.state || "",
        zip: row.zip || "",
        email: row.email || "",
        gender: row.gender || "",
        userType: row.userType || row.usertype || row.userType || "",
      };
  
      const user = await User.findOneAndUpdate(
        { email: userData.email },
        userData,
        { upsert: true, new: true }
      );
      insertedCounts.users++;
  
      // Account
      if (row.account_name) {
        await Account.findOneAndUpdate(
          { name: row.account_name, userId: user._id },
          {
            name: row.account_name,
            userId: user._id,
            account_type: row.account_type || "",
          },
          { upsert: true, new: true }
        );
        insertedCounts.accounts++;
      }
  
      // Category (LOB)
      if (row.category_name) {
        await Category.findOneAndUpdate(
          { category_name: row.category_name },
          {
            category_name: row.category_name,
            collectionId: row.policyCategoryCollectionId || "",
          },
          { upsert: true, new: true }
        );
        insertedCounts.categories++;
      }
  
      // Carrier
      let carrierDoc = null;
      if (row.company_name) {
        carrierDoc = await Carrier.findOneAndUpdate(
          { company_name: row.company_name },
          {
            company_name: row.company_name,
            companyCollectionId: row.companyCollectionId || "",
          },
          { upsert: true, new: true }
        );
        insertedCounts.carriers++;
      }
  
      // Policy
      const policyObj = {
        policyNumber: row.policy_number || row.policyNumber || "",
        policyStartDate: row.policy_start_date
          ? new Date(row.policy_start_date)
          : row.policyStartDate
          ? new Date(row.policyStartDate)
          : null,
        policyEndDate: row.policy_end_date
          ? new Date(row.policy_end_date)
          : row.policyEndDate
          ? new Date(row.policyEndDate)
          : null,
        policyCategoryCollectionId: row.category_name || "",
        companyId: carrierDoc ? carrierDoc._id : undefined,
        userId: user._id,
      };
  
      await Policy.findOneAndUpdate(
        { policyNumber: policyObj.policyNumber, userId: user._id },
        policyObj,
        { upsert: true, new: true }
      );
      insertedCounts.policies++;
    }

  }

  return insertedCounts;
}

parseFile(workerData.filePath, workerData.originalName)
  .then((insertedCounts) => {
    parentPort.postMessage({ success: true, insertedCounts });
    mongoose.connection.close();
  })
  .catch((err) => {
    parentPort.postMessage({ success: false, error: err.message });
    mongoose.connection.close();
  });
