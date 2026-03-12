import swaggerAutogen from 'swagger-autogen';

const doc = {
    info: {
        title: 'Hospital Management API',
        description: 'Backend API for Hospital Management System serving Patient Records.',
        version: '1.0.0'
    },
    host: 'old-hospital-crud-api.onrender.com',
    basePath: '/',
    schemes: ['https'],
};

const outputFile = './swagger-output.json';
const endpointsFiles = [
    './src/app.js'
];

swaggerAutogen({ openapi: '3.0.0' })(outputFile, endpointsFiles, doc);
