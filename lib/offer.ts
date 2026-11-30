// Single source of truth for the AI Tools Assessment.
// The price is $500. No deadline and no client cap.

export const OFFER_NAME = 'AI Tools Assessment';

export const ASSESSMENT_PRICE = 500;

export const formatPrice = (n: number) => `$${n.toLocaleString('en-US')}`;

/** Dollars charged for the assessment. */
export const currentPrice = () => ASSESSMENT_PRICE;

const priced = () => formatPrice(currentPrice());

export function priceLabel() {
  return OFFER_NAME;
}

export function priceCardDetail() {
  return 'Paid upfront. One time. No subscription.';
}

export function contactPriceSentence() {
  return `${priced()}, paid before the interview.`;
}
