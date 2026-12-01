export const LastStep = ({ firstName, onReset }) => {
  return (
    <div className="w-full min-h-full flex justify-center items-center p-4">
      <div className="w-full max-w-md flex flex-col gap-5 rounded-2xl bg-slate-100 p-6 sm:p-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl">🎉</h1>
          <p>Thanks, {firstName || "Name"}!</p>
          <button
            type="button"
            onClick={onReset}
            className="bg-none border border-slate-300 text-black px-5 py-2 rounded-xl cursor-pointer"
          >
            Again
          </button>
        </div>
      </div>
    </div>
  );
};
