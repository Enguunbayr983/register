export const FirstStep = ({ tourInfo, handleOnChange }) => {
  const tours = [
    { id: "Хөвсгөл нуур", days: "4 хоног", price: "450,000₮", icon: "🏔️" },
    {
      id: "Тэрхийн цагаан нуур",
      days: "4 хоног",
      price: "350,000₮",
      icon: "🏕️",
    },
    { id: "Хангайн нуруу", days: "3 хоног", price: "320,000₮", icon: "🐪" },
  ];

  return (
    <div className="w-full min-h-full flex justify-center items-center p-4">
      <div className="w-full max-w-md flex flex-col gap-5 rounded-2xl bg-slate-100 p-6 sm:p-8">
        {/* Step Bar */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div>
            <div className="w-full h-[5px] bg-sky-500 rounded-full mb-1"></div>
            <p className="font-semibold text-sky-600">1. Аялал</p>
          </div>
          <div>
            <div className="w-full h-[5px] bg-slate-200 rounded-full mb-1"></div>
            <p className="text-slate-400">2. Аялагч</p>
          </div>
          <div>
            <div className="w-full h-[5px] bg-slate-200 rounded-full mb-1"></div>
            <p className="text-slate-400">3. Баталгаажуулах</p>
          </div>
        </div>

        {/* Tour Radio Cards */}
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-slate-700">Аялал</p>
          <div className="flex flex-col gap-3">
            {tours.map((item) => (
              <label
                key={item.id}
                className={`flex items-center gap-3 p-3 rounded-lg border bg-white cursor-pointer select-none transition-colors ${
                  tourInfo.tour === item.id
                    ? "border-sky-500 bg-sky-50"
                    : "border-slate-300"
                }`}
              >
                <input
                  onChange={handleOnChange}
                  type="radio"
                  name="tour"
                  value={item.id}
                  checked={tourInfo.tour === item.id}
                  className="appearance-none w-5 h-5 rounded-full border border-slate-300 bg-white checked:bg-sky-500 checked:border-sky-500 transition-colors cursor-pointer"
                />
                <span className="text-xl">{item.icon}</span>
                <div>
                  <p className="text-sm font-medium text-slate-800">
                    {item.id}
                  </p>
                  <p className="text-xs text-slate-500">
                    {item.days} · {item.price}
                  </p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Date Input */}
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-slate-700">Явах өдөр</p>
          <input
            name="date"
            value={tourInfo.date}
            onChange={handleOnChange}
            type="date"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm outline-none"
          />
        </div>

        <button
          type="submit"
          className="bg-sky-500 text-white px-5 py-2 rounded-xl cursor-pointer"
        >
          Дараах →
        </button>
      </div>
    </div>
  );
};
