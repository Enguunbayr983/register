export const ThirdStep = ({ personalInfo, editInfo }) => {
  return (
    <div className="w-full min-h-full flex justify-center items-center p-4">
      <div className="w-full max-w-md flex flex-col gap-5 rounded-2xl bg-slate-100 p-6 sm:p-8">
        <div className="flex flex-col gap-3">
          <p className="text-lg font-semibold text-slate-800">
            Step 3/3 Connection
          </p>
          <div className="w-full h-[5px] bg-slate-200 rounded-full "></div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-1 border border-gray-300 rounded-md p-3">
            <p>First Name: {personalInfo.firstName}</p>
            <p>Last Name: {personalInfo.lastName}</p>
            <p>Email: {personalInfo.email}</p>
            <p>Phone: {personalInfo.phone}</p>
          </div>
          <div className="flex flex-col gap-1 border border-gray-300 rounded-md p-3">
            <p>City: {personalInfo.city}</p>
            <p>Age: {personalInfo.age}</p>
            <p>Goal: {personalInfo.goal}</p>
          </div>
        </div>

        <div className="flex justify-around">
          <button
            type="button"
            onClick={editInfo}
            className="bg-none text-gray-400 px-5 py-2 rounded-xl cursor-pointer"
          >
            Go Back
          </button>
          <button
            type="submit"
            className="bg-green-700 text-white px-5 py-2 rounded-xl cursor-pointer"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
