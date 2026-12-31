const ExcelJS = require('exceljs');

async function createExcel() {

    const workbook = new ExcelJS.Workbook();

    const sheet = workbook.addWorksheet('LoginData');

    sheet.addRow(['Username', 'Password']);

    sheet.addRow(['test@gmail.com', 'Test@123']);

    await workbook.xlsx.writeFile('LoginData.xlsx');

    console.log('Excel file created successfully');
}

createExcel();