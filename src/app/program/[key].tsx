import { Stack, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { View } from 'react-native';

import { Bullets } from '@/components/bullets';
import { RoutineCard } from '@/components/routine-card';
import { Card, EmptyState, Screen, SectionHeader, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { bookProgram } from '@/data/book-programs';
import { listRoutines, type RoutineSummary } from '@/db/repo';
import { startWorkoutFlow } from '@/lib/workout-flow';

/** One program from the book: what it's for, how to follow it, and its routines. */
export default function ProgramScreen() {
  const { key } = useLocalSearchParams<{ key: string }>();
  const db = useSQLiteContext();
  const program = bookProgram(key);
  const [routines, setRoutines] = useState<Map<string, RoutineSummary> | null>(null);

  useFocusEffect(
    useCallback(() => {
      let live = true;
      listRoutines(db).then((all) => {
        if (live) setRoutines(new Map(all.flatMap((r) => (r.starter_key ? [[r.starter_key, r] as const] : []))));
      });
      return () => {
        live = false;
      };
    }, [db]),
  );

  if (!program) return <EmptyState icon="search" title="Program not found" />;
  if (!routines) return null;

  return (
    <Screen>
      <Stack.Screen options={{ title: '' }} />
      <Text variant="title">{program.name}</Text>
      <Text variant="label" color="accent" style={{ marginTop: Spacing.one }}>
        {program.meta}
      </Text>
      <Text style={{ marginTop: Spacing.two }}>{program.summary}</Text>

      <SectionHeader title="How to follow it" />
      <Card>
        <Bullets items={program.howTo} />
      </Card>

      {program.phases.map((phase) => {
        const found = phase.routines.flatMap((r) => routines.get(r.key) ?? []);
        return (
          <View key={phase.title}>
            <SectionHeader title={phase.title} />
            {phase.howTo ? (
              <View style={{ marginBottom: Spacing.three }}>
                <Bullets items={phase.howTo} />
              </View>
            ) : null}
            {found.length ? (
              found.map((r) => <RoutineCard key={r.id} routine={r} onStart={() => startWorkoutFlow(db, r.id)} />)
            ) : (
              <Text variant="caption">You deleted these routines.</Text>
            )}
          </View>
        );
      })}

      <Text variant="caption" style={{ marginTop: Spacing.four, textAlign: 'center' }}>
        From The Men&apos;s Health Big Book of Exercises. {program.source}.
      </Text>
    </Screen>
  );
}
