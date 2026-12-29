import { router, Stack, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Bullets } from '@/components/bullets';
import { ExerciseRow } from '@/components/exercise-browser';
import { Button, Card, EmptyState, ExerciseThumb, Row, Screen, SectionHeader, Segmented, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { displayName, getExercise, usesWeight, type Exercise, type TrackingMode } from '@/data/catalog';
import {
  deleteRoutine,
  duplicateRoutine,
  getRoutine,
  itemForWeek,
  itemMode,
  modePrefs,
  nextWeek,
  type Routine,
  type RoutineItem,
  weekCount,
} from '@/db/repo';
import { useTheme } from '@/hooks/use-theme';
import { confirm } from '@/lib/dialogs';
import { formatWeight, type Unit } from '@/lib/format';
import { useSettings } from '@/lib/settings';
import { groupOf, restLabel, targetLabel } from '@/lib/targets';
import { startWorkoutFlow } from '@/lib/workout-flow';
import { goBack } from '@/lib/nav';

/** What each set is loaded with: the planned weight, or how the exercise is done. */
function loadLabel(it: RoutineItem, mode: TrackingMode, unit: Unit) {
  if (mode === 'time') return null;
  const weighted = usesWeight(getExercise(it.exercise_id));
  if (mode === 'reps') return weighted ? 'Reps only' : 'Bodyweight';
  if (it.weight_kg == null) return weighted ? 'Weighted' : 'Bodyweight + weight';
  return `${weighted ? '' : '+'}${formatWeight(it.weight_kg, unit)} ${unit}`;
}

/** Splits notes written as an intro and "• " bullets, as the book routines' are. */
function splitNotes(notes: string | null) {
  const [intro, ...rest] = (notes ?? '').split('\n');
  if (!rest.length || !rest.every((l) => l.startsWith('• '))) return { intro: notes, howTo: [] };
  return { intro, howTo: rest.map((l) => l.slice(2)) };
}

export default function RoutineScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const routineId = Number(id);
  const db = useSQLiteContext();
  const { settings } = useSettings();
  const [data, setData] = useState<
    { routine: Routine; items: RoutineItem[]; prefs: Map<string, TrackingMode>; weeks: number; next: number } | null | undefined
  >(undefined);
  const [pickedWeek, setPickedWeek] = useState<number | null>(null);

  useFocusEffect(
    useCallback(() => {
      let live = true;
      (async () => {
        const [r, prefs] = await Promise.all([getRoutine(db, routineId), modePrefs(db)]);
        const weeks = weekCount(r?.items ?? []);
        const next = weeks ? await nextWeek(db, routineId, weeks) : 0;
        if (live) setData(r && { ...r, prefs, weeks, next });
      })();
      return () => {
        live = false;
      };
    }, [db, routineId]),
  );

  if (data === undefined) return null;
  if (data === null) return <EmptyState icon="search" title="Routine not found" />;
  const { routine, prefs, weeks } = data;
  const week = pickedWeek ?? data.next;
  const items = data.items.map((it) => itemForWeek(it, week));
  const { intro, howTo } = splitNotes(routine.notes);
  const modes = items.map((it) => itemMode(it, prefs));
  const unplanned = items.some((it, i) => modes[i] === 'weight' && it.weight_kg == null);

  async function onDuplicate() {
    const newId = await duplicateRoutine(db, routineId);
    if (newId) router.replace({ pathname: '/routine/edit', params: { id: String(newId) } });
  }

  async function onDelete() {
    const ok = await confirm({
      title: `Delete "${routine.name}"?`,
      message: 'Past workouts from this routine stay in your history.',
      confirmText: 'Delete',
      destructive: true,
    });
    if (!ok) return;
    await deleteRoutine(db, routineId);
    goBack();
  }

  return (
    <Screen>
      <Stack.Screen
        options={{
          title: '',
          headerRight: () => (
            <Button
              title="Edit"
              kind="ghost"
              size="sm"
              onPress={() => router.push({ pathname: '/routine/edit', params: { id: String(routineId) } })}
            />
          ),
        }}
      />
      <Text variant="title">{routine.name}</Text>
      {intro ? (
        <Text variant="body" color="textSecondary" style={{ marginTop: Spacing.one }}>
          {intro}
        </Text>
      ) : null}

      {weeks ? (
        <View style={{ marginTop: Spacing.three, gap: Spacing.one }}>
          <Segmented
            options={Array.from({ length: weeks }, (_, i) => ({ value: i, label: `Week ${i + 1}` }))}
            value={week}
            onChange={setPickedWeek}
          />
          <Text variant="caption">The targets change every week. This moves on each time you finish the routine.</Text>
        </View>
      ) : null}

      <Button
        title="Start workout"
        icon="play"
        size="lg"
        style={{ marginTop: Spacing.four, marginBottom: howTo.length ? 0 : Spacing.four }}
        disabled={!items.length}
        onPress={() => startWorkoutFlow(db, routineId, weeks ? week : undefined)}
      />

      {howTo.length ? (
        <>
          <SectionHeader title="How to follow it" />
          <Card>
            <Bullets items={howTo} />
          </Card>
          <SectionHeader title="Exercises" />
        </>
      ) : null}

      <Card style={{ paddingVertical: Spacing.one }}>
        {items.length ? (
          items.map((it, i) => {
            const ex = getExercise(it.exercise_id);
            const load = loadLabel(it, modes[i], settings.unit);
            const open = () => router.push({ pathname: '/exercise/[id]', params: { id: it.exercise_id } });
            if (ex && it.superset) {
              return (
                <PlannedRow
                  key={it.id}
                  exercise={ex}
                  item={it}
                  load={it.weight_kg != null ? load : null}
                  divided={i > 0 && groupOf(it.superset) !== groupOf(items[i - 1].superset)}
                  onPress={open}
                />
              );
            }
            return ex ? (
              <ExerciseRow
                key={it.id}
                exercise={ex}
                onPress={open}
                right={
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text variant="label" color="textSecondary">
                      {targetLabel(it)}
                    </Text>
                    {load ? <Text variant="caption">{load}</Text> : null}
                  </View>
                }
              />
            ) : null;
          })
        ) : (
          <EmptyState icon="dumbbell" title="No exercises yet" message="Tap Edit to add some." />
        )}
      </Card>
      {unplanned ? (
        <Text variant="caption" style={{ marginTop: Spacing.two }}>
          Tap Edit to plan a weight for the weighted exercises. You log the weight you actually lift during the workout.
        </Text>
      ) : null}

      <View style={{ marginTop: Spacing.four, gap: Spacing.two }}>
        <Row gap={Spacing.two}>
          <Button title="Duplicate" icon="copy" kind="secondary" style={{ flex: 1 }} onPress={onDuplicate} />
          <Button title="Delete" icon="trash" kind="secondary" style={{ flex: 1 }} onPress={onDelete} />
        </Row>
        {routine.starter_key ? (
          <Text variant="caption" style={{ textAlign: 'center' }}>
            Starter routine — duplicate it to make your own version, or edit it directly.
          </Text>
        ) : null}
      </View>
    </Screen>
  );
}

/** An exercise from a book program, with its order, rest and instructions. */
function PlannedRow({
  exercise,
  item,
  load,
  divided,
  onPress,
}: {
  exercise: Exercise;
  item: RoutineItem;
  load: string | null;
  /** Starts a new group, e.g. the first exercise after a superset. */
  divided: boolean;
  onPress: () => void;
}) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.planned,
        divided && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: theme.border },
        pressed && { opacity: 0.6 },
      ]}>
      <ExerciseThumb id={exercise.id} size={56} />
      <View style={{ flex: 1, gap: 2 }}>
        <Text variant="caption" color="accent">
          {item.superset}
        </Text>
        <Text variant="label">{displayName(exercise)}</Text>
        <Text variant="caption" color="text">
          {[targetLabel(item), load, restLabel(item)].filter(Boolean).join(' · ')}
        </Text>
        {item.cue ? <Text variant="caption">{item.cue}</Text> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  planned: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingVertical: Spacing.two + 2 },
});
