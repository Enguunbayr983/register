"use client";

import { useState } from "react";
import { FirstStep } from "./components/FirstStep";
import { LastStep } from "./components/LastStep";
import { SecondStep } from "./components/SecondStep";
import { ThirdStep } from "./components/ThirdStep";

export default function Home() {
  const INITIAL_INFO = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    city: "",
    age: "",
    goal: "",
  };
  const [errors, setErrors] = useState({});

  const validate = (step, personalInfo) => {
    const error = {};
    if (step === 1) {
      if (!personalInfo.firstName.trim())
        error.firstName = "Write your firstname correctly.";
      if (!personalInfo.lastName.trim())
        error.lastName = "Write your lastname correctly.";
      if (!personalInfo.email.includes("@"))
        error.email = "Write your mail correctly.";
      if (Number(personalInfo.phone.length !== 8))
        error.phone = "Write your number corrrectly??";
    }

    if (step === 2) {
      if (!personalInfo.age) error.age = "Write your age with numbers.";
      if (!personalInfo.city.trim())
        error.city = "Write your lastname correctly.";
    }
    return error;
  };

  const [step, setStep] = useState(1);
  const [personalInfo, setPersonalInfo] = useState(INITIAL_INFO);

  const handleOnChange = (event) => {
    const { value, name } = event.target;
    const newInfo = { ...personalInfo, [name]: value };
    setPersonalInfo(newInfo);

    setErrors({ ...errors, [name]: "" });
    console.log(name, value);
  };

  const handleReset = () => {
    setPersonalInfo(INITIAL_INFO);
    setStep(1);
  };

  const editInfo = (event) => {
    event.preventDefault();
    setStep((prev) => prev - 1);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = validate(step, personalInfo);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setStep((prev) => prev + 1);
  };

  return (
    <main className="mx-auto max-w-md px-4 py-8">
      <h1 className="text-2xl font-bold">🎄Register Pinecone</h1>
      <p className="mt-1 text-sm text-slate-500">3 Step . 2 Minute</p>
      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <FirstStep handleOnChange={handleOnChange} errors={errors} />
        )}
        {step === 2 && (
          <SecondStep
            handleOnChange={handleOnChange}
            editInfo={editInfo}
            personalInfo={personalInfo}
            errors={errors}
          />
        )}
        {step === 3 && (
          <ThirdStep personalInfo={personalInfo} editInfo={editInfo} />
        )}
        {step === 4 && (
          <LastStep firstName={personalInfo.firstName} onReset={handleReset} />
        )}
      </form>
    </main>
  );
}
