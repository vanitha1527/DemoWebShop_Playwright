const { test: base, expect } = require('@playwright/test');
const ExcelJS = require('exceljs');
const path = require('path');
const fs = require('fs');

async function readExcelData() {

    const filePath = path.join(
        __dirname,
        '../test-data/RegistrationData.xlsx'
    );

    console.log('File exists:', fs.existsSync(filePath));

    if (!fs.existsSync(filePath)) {
        throw new Error('Excel file not found: ' + filePath);
    }

    console.log('File size:', fs.statSync(filePath).size);

    const workbook = new ExcelJS.Workbook();

    await workbook.xlsx.readFile(filePath);

    console.log('Excel file loaded successfully');

    const worksheet = workbook.getWorksheet('Test Data');

    if (!worksheet) {
        throw new Error('Test Data sheet not found');
    }

    const excelData = {};

    worksheet.eachRow((row, rowNumber) => {

        if (rowNumber > 1) {

            const id = row.getCell(1).text;
            const value = row.getCell(3).text;

            excelData[id] = value;
        }

    });

    return [{
        firstName: excelData['REG-01'],
        lastName: excelData['REG-02'],
        email: `qa.demo+${Date.now()}@example.com`,
        password: excelData['LOG-02'],
        confirmPassword: excelData['LOG-03'],
        gender: excelData['DATA-03']
    }];
}

const test = base.extend({

    registrationData: async ({}, use) => {

        const data = await readExcelData();

        await use(data);
    }

});

module.exports = { test, expect };