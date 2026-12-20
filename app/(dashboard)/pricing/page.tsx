import { checkoutAction } from '@/lib/payments/actions';
import { Check, Sparkles } from 'lucide-react';
import { getStripePrices, getStripeProducts } from '@/lib/payments/stripe';
import { SubmitButton } from './submit-button';

// Prices are fresh for one hour max
export const revalidate = 3600;

export default async function PricingPage() {
  const [prices, products] = await Promise.all([
    getStripePrices(),
    getStripeProducts()
  ]);

  const basePlan = products.find((product) => product.name === 'Base');
  const plusPlan = products.find((product) => product.name === 'Plus');

  const basePrice = prices.find((price) => price.productId === basePlan?.id);
  const plusPrice = prices.find((price) => price.productId === plusPlan?.id);

  return (
    <main className="bg-[#f5f8f9] flex-1">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
            Pricing
          </p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-gray-900">
            Start free, upgrade when you grow
          </h1>
          <p className="mt-3 text-lg text-gray-600">
            Every plan includes a 7-day free trial. Cancel any time from the billing portal.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          <PricingCard
            name={basePlan?.name || 'Base'}
            price={basePrice?.unitAmount || 800}
            interval={basePrice?.interval || 'month'}
            trialDays={basePrice?.trialPeriodDays || 7}
            features={[
              'Unlimited usage',
              'Unlimited workspace members',
              'Email support'
            ]}
            priceId={basePrice?.id}
          />
          <PricingCard
            highlighted
            name={plusPlan?.name || 'Plus'}
            price={plusPrice?.unitAmount || 1200}
            interval={plusPrice?.interval || 'month'}
            trialDays={plusPrice?.trialPeriodDays || 7}
            features={[
              'Everything in Base, and:',
              'Early access to new features',
              '24/7 support + Slack access'
            ]}
            priceId={plusPrice?.id}
          />
        </div>
      </div>
    </main>
  );
}

function PricingCard({
  name,
  price,
  interval,
  trialDays,
  features,
  priceId,
  highlighted = false
}: {
  name: string;
  price: number;
  interval: string;
  trialDays: number;
  features: string[];
  priceId?: string;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`relative flex flex-col rounded-3xl p-8 ${
        highlighted
          ? 'bg-[#0f4051] text-white shadow-xl shadow-teal-900/20 ring-2 ring-amber-400'
          : 'bg-white text-gray-900 border border-gray-200 shadow-sm'
      }`}
    >
      {highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#0b2b38]">
          <Sparkles className="h-3 w-3" /> Most popular
        </span>
      )}
      <h2 className={`text-2xl font-bold ${highlighted ? 'text-amber-300' : 'text-[#0f4051]'}`}>
        {name}
      </h2>
      <p className={`text-sm mt-1 ${highlighted ? 'text-teal-100/80' : 'text-gray-500'}`}>
        with {trialDays}-day free trial
      </p>
      <p className="mt-6 mb-6 text-5xl font-extrabold tracking-tight">
        ${price / 100}
        <span
          className={`ml-1 text-base font-medium ${highlighted ? 'text-teal-100/70' : 'text-gray-500'}`}
        >
          per user / {interval}
        </span>
      </p>
      <ul className="space-y-3 mb-8 flex-1">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <Check
              className={`h-5 w-5 mr-2 mt-0.5 flex-shrink-0 ${
                highlighted ? 'text-amber-400' : 'text-teal-600'
              }`}
            />
            <span className={highlighted ? 'text-teal-50/90' : 'text-gray-700'}>{feature}</span>
          </li>
        ))}
      </ul>
      <form action={checkoutAction}>
        <input type="hidden" name="priceId" value={priceId} />
        <SubmitButton highlighted={highlighted} />
      </form>
    </div>
  );
}
