import Header from './components/Header'
import HabitForm from './components/HabitForm'
import HabitList from './components/HabitList'
import { HabitProvider } from './context/HabitProvider';
import { useEffect, useState } from 'react';
import { addWeeks, eachDayOfInterval, endOfWeek, startOfWeek, type WeekOptions } from 'date-fns';

export default function App() {
  const [weekOffset, setWeekOffset] = useState(0);
  const week = addWeeks(new Date(), weekOffset);
  const weekOption: WeekOptions = { weekStartsOn: 1 };
  const visibleDates = eachDayOfInterval({
    start: startOfWeek(week, weekOption),
    end: endOfWeek(week, weekOption),
  });

  useEffect(() => {
    function handler() {
      console.log(weekOffset)
    }
    document.addEventListener('click', handler)

    return () => {
      document.removeEventListener('click', handler)
    }
  }, [weekOffset])
  return <div className='max-w-2xl mx-auto p-4 flex flex-col gap-4'>
    <HabitProvider>
      <Header visibleDates={visibleDates} onPrev={() => setWeekOffset(prev => prev - 1)} onNext={() => setWeekOffset(prev => prev + 1)} />
      <HabitForm />
      <HabitList visibleDates={visibleDates} />
    </HabitProvider>
  </div>
}
