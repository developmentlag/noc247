const test = require('node:test');
const assert = require('node:assert/strict');
const { fullTimeEquivalent, compareCoverage, HOURS_IN_CONTINUOUS_WEEK } = require('./staffing');

test('continuous week is 168 hours', () => {
  assert.equal(HOURS_IN_CONTINUOUS_WEEK, 168);
});

test('40-hour seat with no lost time is 4.2 FTE for 168 hours', () => {
  const fte = fullTimeEquivalent({ hoursToCover: 168, hoursPerSeat: 40, productiveFraction: 1 });
  assert.equal(Number(fte.toFixed(2)), 4.2);
});

test('20 percent non-coverage raises the same desk to 5.25 FTE', () => {
  const fte = fullTimeEquivalent({ hoursToCover: 168, hoursPerSeat: 40, productiveFraction: 0.8 });
  assert.equal(Number(fte.toFixed(2)), 5.25);
});

test('three shifts are not reported as three people', () => {
  const result = compareCoverage({
    hoursToCover: 168,
    hoursPerSeat: 40,
    productiveFraction: 0.8,
    hourlyLoadedCost: 40,
    retainedHoursPerWeek: 4,
    retainedHourlyCost: 60,
    monthlyToolCost: 500,
    transitionCost: 2000,
    period: 'year',
    includeTransitionInPeriod: false,
  });
  assert.equal(result.bareFte, 4.2);
  assert.equal(result.fte, 5.25);
  assert.equal(result.wholePeopleIfRoundedUp, 6);
  assert.notEqual(result.fte, 3);
  assert.equal(result.employment, 5.25 * 40 * 40 * 52);
  assert.equal(result.retained, 4 * 52 * 60);
  assert.equal(result.tools, 6000);
  assert.equal(result.transition, 2000);
  assert.equal(result.periodTotal, result.employment + result.retained + result.tools);
});

test('rejects a productive fraction above 1', () => {
  assert.throws(() => fullTimeEquivalent({ hoursToCover: 168, hoursPerSeat: 40, productiveFraction: 1.2 }));
});
