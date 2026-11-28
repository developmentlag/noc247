const HOURS_IN_CONTINUOUS_WEEK = 168;

function assertPositive(name, value) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
    throw new Error(`${name} must be a positive number`);
  }
}

function roundTo(value, decimals) {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

/**
 * Full-time equivalent seats for a coverage window.
 * productiveFraction is the share of paid hours that can sit on the queue.
 * 1 means no allowance for leave. 0.8 means 20% of paid hours are not on the queue.
 */
function fullTimeEquivalent({ hoursToCover, hoursPerSeat, productiveFraction }) {
  assertPositive('hoursToCover', hoursToCover);
  assertPositive('hoursPerSeat', hoursPerSeat);
  assertPositive('productiveFraction', productiveFraction);
  if (productiveFraction > 1) {
    throw new Error('productiveFraction cannot exceed 1');
  }
  const productiveHours = hoursPerSeat * productiveFraction;
  return hoursToCover / productiveHours;
}

function money({ quantity, rate }) {
  if (typeof quantity !== 'number' || !Number.isFinite(quantity) || quantity < 0) {
    throw new Error('quantity must be a non-negative number');
  }
  if (typeof rate !== 'number' || !Number.isFinite(rate) || rate < 0) {
    throw new Error('rate must be a non-negative number');
  }
  return quantity * rate;
}

/**
 * Illustrative employment cost for the seats the arithmetic produces.
 * This is not a NOC247 price and it is not a savings figure.
 * weeks is the number of weeks in the period (52 for a year, 52/12 for a month).
 */
function employmentCost({ fte, hourlyLoadedCost, hoursPerSeat, weeks }) {
  assertPositive('fte', fte);
  if (typeof hourlyLoadedCost !== 'number' || !Number.isFinite(hourlyLoadedCost) || hourlyLoadedCost < 0) {
    throw new Error('hourlyLoadedCost must be a non-negative number');
  }
  assertPositive('hoursPerSeat', hoursPerSeat);
  assertPositive('weeks', weeks);
  return fte * hourlyLoadedCost * hoursPerSeat * weeks;
}

function compareCoverage(input) {
  const bare = fullTimeEquivalent({
    hoursToCover: input.hoursToCover,
    hoursPerSeat: input.hoursPerSeat,
    productiveFraction: 1,
  });
  const withAllowance = fullTimeEquivalent({
    hoursToCover: input.hoursToCover,
    hoursPerSeat: input.hoursPerSeat,
    productiveFraction: input.productiveFraction,
  });
  const weeks = input.period === 'month' ? 52 / 12 : input.period === 'week' ? 1 : 52;
  const employment = employmentCost({
    fte: withAllowance,
    hourlyLoadedCost: input.hourlyLoadedCost,
    hoursPerSeat: input.hoursPerSeat,
    weeks,
  });
  const retained = money({
    quantity: input.retainedHoursPerWeek * weeks,
    rate: input.retainedHourlyCost,
  });
  const tools = money({
    quantity: input.period === 'week' ? input.monthlyToolCost * (12 / 52) : input.period === 'month' ? input.monthlyToolCost : input.monthlyToolCost * 12,
    rate: 1,
  });
  const transition = input.period === 'week' || input.period === 'month' ? input.transitionCost : input.transitionCost;
  return {
    hoursInContinuousWeek: HOURS_IN_CONTINUOUS_WEEK,
    bareFte: roundTo(bare, 2),
    fte: roundTo(withAllowance, 2),
    wholePeopleIfRoundedUp: Math.ceil(roundTo(withAllowance, 2) - 1e-9),
    employment: roundTo(employment, 2),
    retained: roundTo(retained, 2),
    tools: roundTo(tools, 2),
    transition: roundTo(transition, 2),
    periodTotal: roundTo(employment + retained + tools + (input.includeTransitionInPeriod ? transition : 0), 2),
    weeks: roundTo(weeks, 4),
  };
}

module.exports = {
  HOURS_IN_CONTINUOUS_WEEK,
  roundTo,
  fullTimeEquivalent,
  employmentCost,
  compareCoverage,
};
