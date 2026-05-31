
import { eachDayOfInterval, endOfWeek, format, isFuture, startOfWeek, type WeekOptions } from 'date-fns';
import { type Habit } from './../../models/habit';
import { Button } from './Button';

function HabitList() {
    const habits: Habit[] = [{ id: 1, name: 'Drink Water' }, { id: 2, name: 'Exercise' }];
    if (habits.length === 0) {
        return <p className='text-center text-zinc-500 py-12'>No habits yet. Add one above to get started!</p>
    }
    return <div className="flex flex-col gap-3">{
        habits.map((habit) => (<HabitItem key={habit.id} habit={habit} />))
    }</div>
}

function HabitItem({ habit }: { habit: Habit }) {
    const today = new Date();
    const weekOption: WeekOptions = { weekStartsOn: 1 };
    const visibleDates = eachDayOfInterval({
        start: startOfWeek(today, weekOption),
        end: endOfWeek(today, weekOption),
    });
    return (<div className="rounded-xl bg-zinc-800 p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
            <div className="flex gap-3 items-center">
                <span className="font-medium">{habit.name}</span>
                <span className="text-sm text-amber-400">🔥 3</span>
            </div>
            <Button variant="ghost-destructive" className="text-xs">Delete</Button>
        </div>
        <div className="flex gap-1.5">
            {visibleDates.map((date) =>
                <Button className='flex flex-col flex-1 items-center gap-0.5 rounded-lg text-xs' key={date.toISOString()} disabled={isFuture(date)}>
                    <span className='font-medium'>{format(date, 'EEE')}</span>
                    <span className='font-medium'>{format(date, 'd')}</span>
                </Button>)}
        </div>
    </div>)
}

export default HabitList;