
import { eachDayOfInterval, endOfWeek, format, isFuture, isSameDay, startOfWeek, type WeekOptions } from 'date-fns';
import { type Habit } from './../../models/habit';
import { Button } from './Button';

function HabitList({ habits, deleteHabit, toggleHabit }: { habits: Habit[], deleteHabit: (id: string) => void, toggleHabit: (id: string, date: Date) => void }) {
    if (habits.length === 0) {
        return <p className='text-center text-zinc-500 py-12'>No habits yet. Add one above to get started!</p>
    }
    return <div className="flex flex-col gap-3">{
        habits.map((habit) => (<HabitItem key={habit.id} habit={habit} deleteHabit={deleteHabit} toggleHabit={toggleHabit} />))
    }</div>
}

function HabitItem({ habit, deleteHabit, toggleHabit }: { habit: Habit, deleteHabit: (id: string) => void, toggleHabit: (id: string, date: Date) => void }) {
    const today = new Date();
    const weekOption: WeekOptions = { weekStartsOn: 1 };
    const visibleDates = eachDayOfInterval({
        start: startOfWeek(today, weekOption),
        end: endOfWeek(today, weekOption),
    });
    const streak = getStreak(habit.completions);
    return (<div className="rounded-xl bg-zinc-800 p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
            <div className="flex gap-3 items-center">
                <span className="font-medium">{habit.name}</span>
                {streak !== 0 && <span className="text-sm text-amber-400">🔥 {getStreak(habit.completions)}</span>}
            </div>
            <Button variant="ghost-destructive" className="text-xs" onClick={() => deleteHabit(habit.id)}>Delete</Button>
        </div>
        <div className="flex gap-1.5">
            {visibleDates.map((date) =>
                <Button className='flex flex-col flex-1 items-center gap-0.5 rounded-lg text-xs' key={date.toISOString()} disabled={isFuture(date)} variant={habit.completions.some(d => isSameDay(d, date)) ? 'primary' : 'secondary'} onClick={() => toggleHabit(habit.id, date)}>
                    <span className='font-medium'>{format(date, 'EEE')}</span>
                    <span className='font-medium'>{format(date, 'd')}</span>
                </Button>)}
        </div>
    </div >)
}

function getStreak(completions: Date[]) {
    let streak = 0;
    const date = new Date()
    while (completions.some(d => isSameDay(d, date))) {
        streak++;
        date.setDate(date.getDate() - 1);
    }

    return streak;
}

export default HabitList;