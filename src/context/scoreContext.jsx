import { createContext,useState } from "react";

export const ScoreContext = createContext();
export function ScoreProvider({ children }) {
  const [score, setScore] = useState(100);

  const addPoints = (points) => {
    setScore(prev => prev + Number(points)); 
  };

  const deductPoints = (points) => {
    setScore(prev => prev - Number(points));
  };

  const resetScore = () => setScore(100);

  return (
    <ScoreContext.Provider value={{ score, addPoints, deductPoints, resetScore }}>
      {children}
    </ScoreContext.Provider>
  );
} 