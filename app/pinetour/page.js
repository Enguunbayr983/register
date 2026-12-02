"use client";

import { useState } from "react";
import { FirstStep } from "./components/FirstStep";
import { SecondStep } from "./components/SecondStep";
import { ThirdStep } from "./components/ThirdStep";
import { LastStep } from "./components/LastStep";

export default function Home() {
  const INITIAL_INFO = {
    tour: "",
    date: "",
    fullName: "",
    phone: "",
    persons: 0
  };

  

  const [step, setStep] = useState(1);
  const [tourInfo, setTourInfo] = useState(INITIAL_INFO);
  const [errors, setErrors] = useState({});

  const validate = (step , tourInfo) => {
    const error = {};
    if(step === 2){
      if(!tourInfo.fullName.trim()) error.fullName = "Write your name correctly."
      if(tourInfo.phone.length !== 8) error.phone = "Write your phone correctly."
      if(Number(tourInfo.persons) <= 0) error.persons = "How many of you are there??"
    }
    return error;
  }

  const handleOnChange = (event) => {
    const { value, name } = event.target;
    const newInfo = { ...tourInfo, [name]: value };

     setErrors({...errors, [name]: ""});
    setTourInfo(newInfo);
  };

  const handleReset = () => {
    setTourInfo(INITIAL_INFO);
    setStep(1);
  };

  const editInfo = (event) => {
    event.preventDefault();
    setStep((prev) => prev - 1);
  };

  const goToStep = (targetStep) => {
    setStep(targetStep);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

const newErrors = validate(step, tourInfo)
  setErrors(newErrors)
  if (Object.keys(newErrors).length > 0) return;

    setStep((prev) => prev + 1);
  };

  


  return (
    <main className="mx-auto max-w-md px-4 py-8">
      <h1 className="text-2xl font-bold">✈️ PineTour захиалга</h1>
      <p className="mt-1 text-sm text-slate-500">
        Аяллаа сонгоод, 3 алхмаар захиална уу
      </p>

      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <FirstStep tourInfo={tourInfo} handleOnChange={handleOnChange} />
        )}
        {step === 2 && (
          <SecondStep
            tourInfo={tourInfo}
            handleOnChange={handleOnChange}
            editInfo={editInfo}
            errors={errors}
          />
        )}
        {step === 3 && (
          <ThirdStep
            tourInfo={tourInfo}
            editInfo={editInfo}
            goToStep={goToStep}
          />
        )}
        {step === 4 && <LastStep date={tourInfo.date} onReset={handleReset} />}
      </form>
    </main>
  );
}
