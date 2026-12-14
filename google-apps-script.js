function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Заявки") || SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Дата и время",
        "Фамилия и имя",
        "Telegram",
        "Телефон",
        "Email",
        "Согласие на ПДн",
        "Продукт",
        "Страница"
      ]);
    }

    var data = JSON.parse(e.postData.contents);
    sheet.appendRow([
      new Date(),
      data.full_name || "",
      data.telegram || "",
      data.phone || "",
      data.email || "",
      data.consent ? "Да" : "Нет",
      data.product || "",
      data.page_url || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
