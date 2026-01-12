import { useEffect, useMemo, useState, type ChangeEvent } from "react";
import "./App.scss";

function App() {
  const [time, setTime] = useState(1);
  const [progress, setProgress] = useState(0);
  const [start, setStart] = useState(false);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    if (Number(value) !== 0) {
      setTime(Number(value));
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (start && progress < 100) {
        setProgress((prev) => prev + 1);
      }
    }, time*10);

    return () => clearTimeout(timer);
  }, [start, progress]);

  const handleStart = () => {
    setProgress(0);
    setStart(true);
  };

  const disabled = useMemo(() => {
    return progress > 0 && progress !== 100
  },[progress])

  return (
    <div className="flex w-full h-screen justify-center items-center timer flex-col">
      <h2 className="text-4xl font-semibold">- Time Loader -</h2>
      <div className="mt-18 flex justify-center items-center gap-4">
        <input
          className="border border-gray-300 disabled:cursor-not-allowed w-32 h-12 rounded-sm p-2 bg-gray-100"
          value={time}
          min={1}
          type="number"
          onChange={handleInputChange}
          disabled={disabled}
        />
        <button
          className="w-32 disabled:cursor-not-allowed font-semibold bg-blue-500 cursor-pointer text-white h-12 rounded-sm"
          onClick={handleStart}
          disabled={disabled}
        >
          {" "}
          Start
        </button>
      </div>
      <div className="progress_bar relative flex justify-center overflow-hidden items-center font-bold w-68 rounded-full bg-gray-200 h-9 mt-4">
        <div
          className="absolute inset-0 gradient-blue"
          style={{ width: `${Number(progress)}%` }}
        />
        <p className="text-gray-400 mix-blend-difference opacity-55">
          {progress}%
        </p>
      </div>
    </div>
  );
}

export default App;
