const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Patient = require('../models/Patient');
const Record = require('../models/Record');

// Load environment variables
dotenv.config();

const patients = [
  {
    firstName: 'John',
    lastName: 'Doe',
    dateOfBirth: new Date('1985-03-15'),
    gender: 'Male',
    contactInfo: {
      phone: '+1-555-0101',
      email: 'john.doe@example.com'
    }
  },
  {
    firstName: 'Jane',
    lastName: 'Smith',
    dateOfBirth: new Date('1990-07-22'),
    gender: 'Female',
    contactInfo: {
      phone: '+1-555-0102',
      email: 'jane.smith@example.com'
    }
  },
  {
    firstName: 'Michael',
    lastName: 'Johnson',
    dateOfBirth: new Date('1978-11-08'),
    gender: 'Male',
    contactInfo: {
      phone: '+1-555-0103',
      email: 'michael.j@example.com'
    }
  },
  {
    firstName: 'Emily',
    lastName: 'Williams',
    dateOfBirth: new Date('1995-02-14'),
    gender: 'Female',
    contactInfo: {
      phone: '+1-555-0104',
      email: 'emily.w@example.com'
    }
  },
  {
    firstName: 'David',
    lastName: 'Brown',
    dateOfBirth: new Date('1982-09-30'),
    gender: 'Male',
    contactInfo: {
      phone: '+1-555-0105',
      email: 'david.brown@example.com'
    }
  }
];

const recordTemplates = [
  { recordType: 'Allergy', description: 'Allergic to penicillin' },
  { recordType: 'Vaccination', description: 'COVID-19 vaccine - Pfizer' },
  { recordType: 'Vaccination', description: 'Flu vaccine - annual' },
  { recordType: 'Diagnosis', description: 'Hypertension - Stage 1' },
  { recordType: 'Medication', description: 'Lisinopril 10mg daily' },
  { recordType: 'Lab Result', description: 'Blood pressure: 130/85 mmHg' },
  { recordType: 'Procedure', description: 'Annual physical examination' },
  { recordType: 'Allergy', description: 'Latex allergy - mild' }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Patient.deleteMany({});
    await Record.deleteMany({});
    console.log('Cleared existing data');

    // Insert patients
    const insertedPatients = await Patient.insertMany(patients);
    console.log(`Inserted ${insertedPatients.length} patients`);

    // Create records for each patient
    const records = [];
    insertedPatients.forEach((patient, index) => {
      // Each patient gets 2-4 random records
      const numRecords = Math.floor(Math.random() * 3) + 2;
      for (let i = 0; i < numRecords; i++) {
        const template = recordTemplates[Math.floor(Math.random() * recordTemplates.length)];
        records.push({
          patient: patient._id,
          recordType: template.recordType,
          description: template.description,
          date: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000), // Random date within last year
          notes: `Additional notes for ${patient.firstName} ${patient.lastName}`
        });
      }
    });

    const insertedRecords = await Record.insertMany(records);
    console.log(`Inserted ${insertedRecords.length} records`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
