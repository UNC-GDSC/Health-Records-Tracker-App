const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Health Records Tracker API',
      version: '1.0.0',
      description: 'A comprehensive API for managing patient health records',
      contact: {
        name: 'UNC-Chapel Hill GDSC',
        url: 'https://github.com/UNC-GDSC'
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT'
      }
    },
    servers: [
      {
        url: process.env.API_BASE_URL || 'http://localhost:5000',
        description: 'Development server'
      }
    ],
    tags: [
      {
        name: 'Patients',
        description: 'Patient management endpoints'
      },
      {
        name: 'Records',
        description: 'Health records management endpoints'
      },
      {
        name: 'Health',
        description: 'API health check endpoints'
      }
    ],
    components: {
      schemas: {
        Patient: {
          type: 'object',
          required: ['firstName', 'lastName'],
          properties: {
            _id: {
              type: 'string',
              description: 'Auto-generated patient ID'
            },
            firstName: {
              type: 'string',
              description: 'Patient first name',
              minLength: 2,
              maxLength: 50
            },
            lastName: {
              type: 'string',
              description: 'Patient last name',
              minLength: 2,
              maxLength: 50
            },
            dateOfBirth: {
              type: 'string',
              format: 'date',
              description: 'Patient date of birth'
            },
            gender: {
              type: 'string',
              enum: ['Male', 'Female', 'Other', 'Prefer not to say'],
              description: 'Patient gender'
            },
            contactInfo: {
              type: 'object',
              properties: {
                phone: {
                  type: 'string',
                  description: 'Patient phone number'
                },
                email: {
                  type: 'string',
                  format: 'email',
                  description: 'Patient email address'
                }
              }
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Record creation timestamp'
            }
          }
        },
        Record: {
          type: 'object',
          required: ['patient', 'recordType', 'description', 'date'],
          properties: {
            _id: {
              type: 'string',
              description: 'Auto-generated record ID'
            },
            patient: {
              type: 'string',
              description: 'Reference to patient ID'
            },
            recordType: {
              type: 'string',
              enum: ['Allergy', 'Vaccination', 'Diagnosis', 'Medication', 'Lab Result', 'Procedure', 'Other'],
              description: 'Type of health record'
            },
            description: {
              type: 'string',
              description: 'Record description',
              minLength: 3,
              maxLength: 500
            },
            date: {
              type: 'string',
              format: 'date',
              description: 'Date of the health record'
            },
            notes: {
              type: 'string',
              description: 'Additional notes',
              maxLength: 1000
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Record creation timestamp'
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Error message'
            },
            details: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  field: {
                    type: 'string'
                  },
                  message: {
                    type: 'string'
                  }
                }
              }
            }
          }
        }
      }
    }
  },
  apis: ['./routes/*.js', './controllers/*.js']
};

const specs = swaggerJsdoc(options);

module.exports = specs;
