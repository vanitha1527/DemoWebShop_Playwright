
const { test, expect } = require('../fixtures/customFixture');

test('Verify DemoWebShop Excel Test Cases', async ({ manualTestCases }) => {

    console.log('Total Test Cases:', manualTestCases.length);

    for (const testCase of manualTestCases) {
        console.log(testCase.id, testCase.module, testCase.scenario);
    }

    expect(manualTestCases.length).toBe(13);
});
