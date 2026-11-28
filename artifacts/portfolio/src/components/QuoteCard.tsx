export default function QuoteCard() {
  return (
    <div className="glass rounded-2xl p-6 relative overflow-hidden group">
      <div className="flex gap-4 items-start">
        <div className="text-4xl text-[var(--accent-yellow)] font-serif leading-none mt-1 shrink-0">"</div>
        <p className="text-sm md:text-base italic text-foreground leading-relaxed pr-2">
          My technical background keeps me grounded. A security strategy needs to make sense for the business—and for the people who have to put it into practice.
          <span className="text-4xl text-[var(--accent-yellow)] font-serif leading-none align-bottom ml-1 relative top-2">"</span>
        </p>
      </div>
    </div>
  );
}
