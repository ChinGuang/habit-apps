import { useState, type ReactNode } from 'react';
import type { Habit } from '../../models/habit';
import { isSameDay } from 'date-fns';
import { HabitContext } from './useHabits';



export function HabitProvider({ children }: { children: ReactNode }) {
    const [habits, setHabits] = useState<Habit[]>([]);

    function addHabit(name: string) {
        setHabits([...habits, { id: crypto.randomUUID(), name, completions: [] }])
    }

    function deleteHabit(id: string) {
        setHabits(prev => prev.filter(habit => habit.id !== id))
    }

    function toggleHabit(id: string, date: Date) {
        setHabits(prev => (
            prev.map(habit => {
                if (habit.id !== id) return habit;

                const alreadyDone = habit.completions.some(c => isSameDay(c, date));
                const completions = alreadyDone ? habit.completions.filter(c => !isSameDay(c, date)) : [...habit.completions, date];
                return {
                    ...habit,
                    completions,
                }
            })
        ))
    }
    return <HabitContext value={{ habits, addHabit, deleteHabit, toggleHabit }}>{children}</HabitContext>
}

