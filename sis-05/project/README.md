# Booking Availability Checker

A small Python function that decides whether a requested room-booking interval is valid. It does not save bookings or access a database; it only checks one proposed interval against the supplied active bookings.

## Requirements

- Python 3.10 or newer
- Standard library only; there are no third-party runtime dependencies

## Setup

Clone or copy this directory, then run the commands below from this directory. No dependency installation is required.

## Commands

Run the tests:

```bash
python -m unittest -v
```

Run the project lint checks:

```bash
python tools/lint.py
```

Compile-check the Python files:

```bash
python -m compileall -q .
```

Try a valid request:

```bash
python -c "from booking import can_book; print(can_book(660, 720, 540, False, [(600, 660)]))"
```

Expected output for the example: `True`.

## Booking rules

Times are integer minutes after midnight. A candidate interval must start after `now`, remain within the day, last no more than 120 minutes, and not overlap an existing booking. Intervals are half-open (`[start, end)`), so bookings may touch at an endpoint. The function returns a Boolean and does not modify the supplied bookings.

Fractional and Boolean candidate time values are rejected with `False`. Existing-booking tuples are assumed to satisfy the function contract.
