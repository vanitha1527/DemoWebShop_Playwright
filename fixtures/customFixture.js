const { test: base, expect } = require('@playwright/test');
const ExcelJS = require('exceljs');
const path = require('path');

const filePath = path.join(
    __dirname,
    '../test-data/DemoWebShop_Manual_Test_Cases_ExcelJS_Clean.xlsx'
);

// ========================================
// 1. Read Manual Test Cases
// ========================================

async function readTestCases() {

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.getWorksheet('Test Cases');

    if (!worksheet) {
        throw new Error('Test Cases sheet not found');
    }

    const testCases = [];

    worksheet.eachRow((row, rowNumber) => {

        if (rowNumber === 1) return;

        testCases.push({
            id: row.getCell(1).text.trim(),
            module: row.getCell(2).text.trim(),
            scenario: row.getCell(3).text.trim(),
            expectedResult: row.getCell(7).text.trim(),
            priority: row.getCell(8).text.trim()
        });

    });

    return testCases;
}

// ========================================
// 2. Read Registration Data
// ========================================

async function readRegistrationData() {

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.getWorksheet('Test Data');

    if (!worksheet) {
        throw new Error('Test Data sheet not found');
    }

    const headerValues = worksheet.getRow(1).values;

    const fieldColumn = headerValues.findIndex(
        value => String(value || '').trim() === 'Field'
    );

    const sampleValueColumn = headerValues.findIndex(
        value => String(value || '').trim() === 'Sample Value'
    );

    if (fieldColumn === -1 || sampleValueColumn === -1) {
        throw new Error('Field or Sample Value column not found');
    }

    const excelData = {};

    worksheet.eachRow((row, rowNumber) => {

        if (rowNumber === 1) return;

        const values = row.values;

        const field = String(values[fieldColumn] || '').trim();
        const value = String(values[sampleValueColumn] || '').trim();

        if (field) {
            excelData[field] = value;
        }

    });

    const registrationData = {
        gender: excelData['Gender'],
        firstName: excelData['First Name'],
        lastName: excelData['Last Name'],
        email: excelData['Registration Email'],
        password: excelData['Registration Password'],
        confirmPassword: excelData['Confirm Password']
    };

    for (const [key, value] of Object.entries(registrationData)) {
        if (!value) {
            throw new Error(`Missing Excel registration data: ${key}`);
        }
    }
    return registrationData;
}

// ========================================
// 3. Read Login Data
// ========================================

async function readLoginData() {

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.getWorksheet('Test Data');

    if (!worksheet) {
        throw new Error('Test Data sheet not found');
    }

    const headerValues = worksheet.getRow(1).values;

    const fieldColumn = headerValues.findIndex(
        value => String(value || '').trim() === 'Field'
    );

    const sampleValueColumn = headerValues.findIndex(
        value => String(value || '').trim() === 'Sample Value'
    );

    if (fieldColumn === -1 || sampleValueColumn === -1) {
        throw new Error('Field or Sample Value column not found');
    }

    const loginData = {};

    worksheet.eachRow((row, rowNumber) => {

        if (rowNumber === 1) return;

        const values = row.values;

        const field = String(values[fieldColumn] || '').trim();
        const value = String(values[sampleValueColumn] || '').trim();

        if (field === 'Login Email') {
            loginData.email = value;
        }

        if (field === 'Login Password') {
            loginData.password = value;
        }

    });

    if (!loginData.email || !loginData.password) {
        throw new Error('Missing Excel login data');
    }
    return loginData;
}

// ========================================
// 4. Read Search Data
// ========================================

async function readSearchData() {

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.getWorksheet('Test Data');

    if (!worksheet) {
        throw new Error('Test Data sheet not found');
    }

    const headerValues = worksheet.getRow(1).values;

    const fieldColumn = headerValues.findIndex(
        value => String(value || '').trim() === 'Field'
    );

    const sampleValueColumn = headerValues.findIndex(
        value => String(value || '').trim() === 'Sample Value'
    );

    if (fieldColumn === -1 || sampleValueColumn === -1) {
        throw new Error('Field or Sample Value column not found');
    }

    const searchData = {};

    worksheet.eachRow((row, rowNumber) => {

        if (rowNumber === 1) return;

        const values = row.values;

        const field = String(values[fieldColumn] || '').trim();
        const value = String(values[sampleValueColumn] || '').trim();

        if (field === 'Gift Card Search') {
            searchData.giftCardSearch = value;
        }

        if (field === 'Invalid Search') {
            searchData.invalidSearch = value;
        }

    });

    if (!searchData.giftCardSearch || !searchData.invalidSearch) {
        throw new Error('Missing Excel search data');
    }
    return searchData;
}

async function readCartData() {

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.getWorksheet('Test Data');

    if (!worksheet) {
        throw new Error('Test Data sheet not found');
    }

    const headerValues = worksheet.getRow(1).values;

    const fieldColumn = headerValues.findIndex(
        value => String(value || '').trim() === 'Field'
    );

    const sampleValueColumn = headerValues.findIndex(
        value => String(value || '').trim() === 'Sample Value'
    );

    if (fieldColumn === -1 || sampleValueColumn === -1) {
        throw new Error('Field or Sample Value column not found');
    }

    const excelData = {};

    worksheet.eachRow((row, rowNumber) => {

        if (rowNumber === 1) return;

        const field = String(row.values[fieldColumn] || '').trim();
        const value = String(row.values[sampleValueColumn] || '').trim();

        if (field) {
            excelData[field] = value;
        }
    });

    const cartData = {
        product: excelData['Cart Product'],
        quantity: excelData['Cart Quantity'],
        firstName: excelData['First Name'],
        lastName: excelData['Last Name'],
        email: excelData['Login Email'],
        company: excelData['Company'],
        city: excelData['City'],
        address1: excelData['Address'],
        zipCode: excelData['PIN / ZIP'],
        phone: excelData['Phone']
    };

    for (const [key, value] of Object.entries(cartData)) {
        if (!value) {
            throw new Error(`Missing Excel cart data: ${key}`);
        }
    }
    return cartData;
}
async function readWishlistData() {

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.getWorksheet('Test Data');

    if (!worksheet) {
        throw new Error('Test Data sheet not found');
    }

    const headerValues = worksheet.getRow(1).values;

    const fieldColumn = headerValues.findIndex(
        value => String(value || '').trim() === 'Field'
    );

    const sampleValueColumn = headerValues.findIndex(
        value => String(value || '').trim() === 'Sample Value'
    );

    if (fieldColumn === -1 || sampleValueColumn === -1) {
        throw new Error('Field or Sample Value column not found');
    }

    let product;

    worksheet.eachRow((row, rowNumber) => {

        if (rowNumber === 1) return;

        const field = String(row.values[fieldColumn] || '').trim();
        const value = String(row.values[sampleValueColumn] || '').trim();

        if (field === 'Wishlist Product') {
            product = value;
        }
    });

    if (!product) {
        throw new Error('Missing Excel wishlist product');
    }

    return { product };
}
// ========================================
// 6. Custom Playwright Fixtures
// ========================================

const test = base.extend({

    manualTestCases: async ({}, use) => {
        const data = await readTestCases();
        await use(data);
    },

    registrationData: async ({}, use) => {
        const data = await readRegistrationData();
        await use(data);
    },

    loginData: async ({}, use) => {
        const data = await readLoginData();
        await use(data);
    },

    searchData: async ({}, use) => {
        const data = await readSearchData();
        await use(data);
    },

    cartData: async ({}, use) => {
        const data = await readCartData();
        await use(data);
    },
    wishlistData: async ({}, use) => {
    const data = await readWishlistData();
    await use(data);
}

});

// ========================================
// 7. Export Fixtures
// ========================================

module.exports = {
    test,
    expect
};
