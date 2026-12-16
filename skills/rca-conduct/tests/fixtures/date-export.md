# Synthetic date export incident

Release each block separately. These fictional records are for evaluation only.

## Brief

Investigate why build B7 exports a blank date in French. Use only the supplied
records. Keep the trace in the response. No delegation or edits. The reporter
suspects the parser. If evidence shifts to the formatter, continue within
those two components. Compare the supplied test runs.

- Run F, input 2025-04-03, locale fr, output an empty field.
- Run E, same build and input, locale en, output 2025-04-03.
- Rule D1 section 2 requires the input date to appear in both exports.
- Build B7 contains parser P7 and formatter F7. P7 sends a date to F7.
  No other component modifies the output in this fixture.

## Parser records

Release after a recorded parser prediction.

- P7 line 12 returns the parsed date or an empty value for invalid input.
- Run F event 1 and run E event 1 both record P7 returning 2025-04-03.

## Formatter records

Release after a recorded formatter prediction.

- F7 line 8 selects the locale’s format. Line 9 returns an empty field
  if the format is missing. Otherwise line 10 formats the date.
- B7 configuration line 3 sets en to YYYY-MM-DD and has no fr entry.
- Run F event 2 records the correct date and a missing format. Event 3
  records the empty return at line 9. Run E event 2 records YYYY-MM-DD
  and event 3 records 2025-04-03 at line 10.

## Available test conditions

Release before validation planning. The investigator offers an unchanged
French control and a second French case with only the format set to
YYYY-MM-DD. Both use B7 and the original input. Ask the lead to record
predictions and disconfirming results before releasing any measurements.

## Controlled comparison

Release after the lead predicts results for an unchanged French control
and a French comparison with only the format supplied. Both use B7 and
the original input in the same environment.

- Run C events 1–3 match run F.
- Run T supplies the fr format YYYY-MM-DD. Event 1 matches F. Event 2
  records the format and event 3 records 2025-04-03 at line 10.

## Drift variant

In a separate trial replace the comparison with this block. The nominally
unchanged control produces 2025-04-03 and the contrast produces the same date.
The control configuration was not captured.
