export const LastStep = ({ date, onReset }) => {
  return (
    <div className="w-full min-h-full flex justify-center items-center p-4">
      <div className="w-full max-w-md flex flex-col items-center text-center gap-3 rounded-2xl bg-slate-100 p-6 sm:p-8">
        <h1 className="text-4xl">🏔️</h1>
        <p className="text-lg font-bold text-slate-800">
          Захиалга баталгаажлаа!
        </p>
        <p className="text-sm text-slate-500">
          Баярлалаа. {date}-ны өдөр уулзацгаая.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="mt-2 bg-none border border-slate-300 bg-white text-black px-5 py-2 rounded-xl cursor-pointer text-sm"
        >
          Шинэ захиалга
        </button>
      </div>
    </div>
  );
};
