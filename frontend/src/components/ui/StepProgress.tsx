import { Check } from 'lucide-react';

const STEPS = ['Palveluehdot', 'Hakemus', 'Vahvistus'];

export function StepProgress({ currentStep }: { currentStep: 0 | 1 | 2 }) {
  return (
    <nav aria-label="Hakemuksen vaiheet" className="mb-8">
      <ol className="flex items-center gap-2 text-sm">
        {STEPS.map((label, i) => {
          const done = i < currentStep;
          const active = i === currentStep;

          return (
            <li key={label} className="flex items-center gap-2">
              <span
                aria-current={active ? 'step' : undefined}
                className={`flex items-center gap-2 font-medium ${
                  active ? 'text-foreground' : done ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                <span
                  className={`flex size-6 items-center justify-center rounded-full text-xs font-semibold tabular-nums ${
                    active
                      ? 'bg-primary text-primary-foreground'
                      : done
                        ? 'bg-secondary text-primary'
                        : 'border bg-card'
                  }`}
                >
                  {done ? <Check className="size-3.5" aria-hidden="true" /> : i + 1}
                </span>
                <span className={!active ? 'hidden sm:inline' : ''}>
                  {label}
                  {done && <span className="sr-only"> (valmis)</span>}
                </span>
              </span>

              {i < STEPS.length - 1 && (
                <span className="h-px w-6 bg-border sm:w-10" aria-hidden="true" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
