'use client';

import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/redux/rootReducer';
import { increment, decrement } from '@/redux/features/exampleSlice';

export default function Counter() {
  const count = useSelector((state: RootState) => state.example.count);
  const dispatch = useDispatch();

  return (
    <div className="space-x-2">
      <button onClick={() => dispatch(decrement())}>-</button>
      <span>{count}</span>
      <button onClick={() => dispatch(increment())}>+</button>
    </div>
  );
}
