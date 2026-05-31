import { useNavigate } from 'react-router-dom';
import { useTripStore } from '@/store/tripStore';

const STEPS = ['/hotels', '/attractions', '/itinerary', '/parking', '/summary'] as const;

export function useTripNavigation() {
  const navigate = useNavigate();
  const searchParams = useTripStore((s) => s.searchParams);

  function goToStep(path: string) {
    navigate(path);
  }

  function nextStep(currentPath: string) {
    const idx = STEPS.indexOf(currentPath as typeof STEPS[number]);
    if (idx !== -1 && idx < STEPS.length - 1) {
      navigate(STEPS[idx + 1]);
    }
  }

  function prevStep(currentPath: string) {
    const idx = STEPS.indexOf(currentPath as typeof STEPS[number]);
    if (idx > 0) {
      navigate(STEPS[idx - 1]);
    } else {
      navigate('/');
    }
  }

  function startPlanning() {
    navigate('/hotels');
  }

  return { goToStep, nextStep, prevStep, startPlanning, searchParams, steps: STEPS };
}
