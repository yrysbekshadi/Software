# Low-code implementation — LibreOffice Calc (free)

The same feature contract is implemented as a spreadsheet with a formula-based decision column. Open `EventSeatValidator.ods.xlsx` in LibreOffice Calc (free desktop edition). Enter a request ID, seat count, event capacity, already-reserved count and existing IDs; the `Decision` formula returns the same decision codes as the JavaScript version. The `Rules` sheet documents the configuration.

The formula uses Calc's `REGEX`, numeric and integer checks, `SEARCH`/`SUBSTITUTE` for case-insensitive duplicate detection, and a capacity comparison. The workbook includes the eight fictional test inputs. No paid add-on or built-in AI is used.

This repository contains the editable `.xlsx` workbook, not a screenshot pretending to be an online service. The builder used is local LibreOffice Calc; the screenshot is a rendered view of the workbook with calculated outcomes.
