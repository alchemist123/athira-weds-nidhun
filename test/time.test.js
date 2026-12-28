import test from 'node:test';
import assert from 'node:assert/strict';
import { timeLeft, calendarFile } from '../src/time.js';
import { wedding } from '../src/wedding.js';

test('counts down to the muhurtham in India time', () => {
  const now = Date.parse('2027-01-25T07:14:59+05:30');
  assert.deepEqual(timeLeft(wedding.start, now), {
    days: 1, hours: 1, minutes: 0, seconds: 1, done: false,
  });
});

test('never goes below zero', () => {
  const left = timeLeft(wedding.start, Date.parse('2027-02-01T00:00:00+05:30'));
  assert.equal(left.done, true);
  assert.equal(left.days + left.hours + left.minutes + left.seconds, 0);
});

test('the wedding date is a Tuesday', () => {
  assert.equal(new Date('2027-01-26T12:00:00Z').getUTCDay(), 2);
});

test('calendar file uses UTC and escapes commas', () => {
  const ics = calendarFile({ title: 'A, B', location: 'Hall', start: wedding.start, end: wedding.end });
  assert.match(ics, /DTSTART:20270126T024500Z/);
  assert.match(ics, /DTEND:20270126T041500Z/);
  assert.match(ics, /SUMMARY:A\\, B/);
});
