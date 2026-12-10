const STEPS = [
  'Check your electricity bill for your exact DISCOM, and confirm your location.',
  'Decide the residential solar capacity you are considering.',
  'Use our calculator to check your potential government subsidy eligibility.',
  'ARK reviews your project requirement with you.',
  'You apply through the relevant official government portal (e.g. PM Surya Ghar national portal).',
  'Your DISCOM carries out the necessary technical feasibility and approval.',
  'Installation is completed by an appropriately registered vendor.',
  'Your DISCOM inspects and commissions the system.',
  'You complete the subsidy claim process as an eligible customer.',
  'Payment is processed through the applicable government mechanism (e.g. Direct Benefit Transfer).',
];

export default function SubsidyJourney() {
  return (
    <div>
      <p className="text-sm text-slate-600 mb-6 max-w-2xl">
        ARK assists with documentation and installation-related procedures where applicable. ARK does not personally
        approve or release government subsidies — that is handled by the relevant government portal, DISCOM and
        scheme administrator.
      </p>
      <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {STEPS.map((step, i) => (
          <li key={i} className="flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-200 p-4">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white text-xs font-bold">
              {i + 1}
            </span>
            <span className="text-sm text-slate-700 leading-snug">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
