<?php

namespace App\Support;

use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\DB;

// Meta de la cuenca de visitas del inicio.
// Al llegar a la meta se queda dos días festejando y después sube 500 más, sin fin.
// Se guarda en la tabla settings para que el festejo dure lo mismo para todos.
class VisitGoal
{
    public const FIRST = 2500;

    public const STEP = 500;

    public const PARTY_DAYS = 2;

    private const GOAL_KEY = 'visit_goal';

    private const REACHED_KEY = 'visit_goal_reached_at';

    /** @return array{goal: int, goal_reached: bool} */
    public static function current(int $visitors): array
    {
        return DB::transaction(function () use ($visitors): array {
            $stored = DB::table('settings')
                ->whereIn('key', [self::GOAL_KEY, self::REACHED_KEY])
                ->lockForUpdate()
                ->pluck('value', 'key');
            $goal = max(self::FIRST, (int) ($stored[self::GOAL_KEY] ?? self::FIRST));
            $reachedAt = isset($stored[self::REACHED_KEY]) ? CarbonImmutable::parse($stored[self::REACHED_KEY]) : null;
            $now = CarbonImmutable::now();
            $before = [$goal, $reachedAt?->toIso8601String()];

            // Pasados los dos días se abre la meta siguiente.
            // Si ya se rebasó también, ese mismo momento cuenta como festejo nuevo.
            if ($reachedAt && $now->greaterThanOrEqualTo($reachedAt->addDays(self::PARTY_DAYS))) {
                $goal += self::STEP;
                $reachedAt = null;
            }
            if (! $reachedAt && $visitors >= $goal) {
                $reachedAt = $now;
            }

            if ($before !== [$goal, $reachedAt?->toIso8601String()]) {
                self::save(self::GOAL_KEY, (string) $goal);
                self::save(self::REACHED_KEY, $reachedAt?->toIso8601String());
            }

            return ['goal' => $goal, 'goal_reached' => $reachedAt !== null];
        });
    }

    private static function save(string $key, ?string $value): void
    {
        DB::table('settings')->updateOrInsert(['key' => $key], ['value' => $value, 'updated_at' => now()]);
    }
}
