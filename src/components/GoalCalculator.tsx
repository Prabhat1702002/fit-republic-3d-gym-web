import React, { useMemo, useState } from 'react';
import { BarChart3, Send } from 'lucide-react';
import {
  BranchName,
  GoalOption,
  buildWhatsAppUrl,
} from '../data/studioData';

const GOALS: GoalOption[] = [
  'Fat Loss',
  'Muscle Gain',
  'Athletic Conditioning',
];

const BRANCH_OPTIONS: BranchName[] = [
  'Saket Flagship',
  'Bicholi Mardana Bypass',
];

export function GoalCalculator() {
  const [age, setAge] = useState(28);
  const [heightCm, setHeightCm] = useState(174);
  const [weightKg, setWeightKg] = useState(74);
  const [selectedGoal, setSelectedGoal] = useState<GoalOption>('Fat Loss');
  const [selectedBranch, setSelectedBranch] = useState<BranchName>('Saket Flagship');

  const result = useMemo(() => {
    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);

    let bmiCategory = 'Healthy Weight';
    let bmiColorClass = 'text-success';
    if (bmi < 18.5) {
      bmiCategory = 'Underweight';
      bmiColorClass = 'text-primary';
    } else if (bmi >= 25 && bmi < 30) {
      bmiCategory = 'Overweight';
      bmiColorClass = 'text-primary';
    } else if (bmi >= 30) {
      bmiCategory = 'High Body Fat';
      bmiColorClass = 'text-error';
    }

    // Mifflin-St Jeor Baseline * Moderate Activity (1.45)
    const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 40;
    const maintenance = bmr * 1.45;

    let targetCalories = Math.round(maintenance / 10) * 10;
    let programTitle = 'CrossFit & Functional Training';
    let programNote = 'Daily varied WODs, engine conditioning, and mobility recovery.';

    if (selectedGoal === 'Fat Loss') {
      targetCalories = Math.max(1400, Math.round((maintenance - 420) / 10) * 10);
      programTitle = 'F45 & HIIT + Personal Transformation';
      programNote = 'High-burn metabolic intervals paired with coached nutrition tracking.';
    } else if (selectedGoal === 'Muscle Gain') {
      targetCalories = Math.round((maintenance + 320) / 10) * 10;
      programTitle = 'Kettlebell & Olympic Strength';
      programNote = 'Progressive barbell & kettlebell overload with protein-focused coaching.';
    }

    const whatsappMessage = `Hi Vineet, here is my Fit Republic Plan: Goal: ${selectedGoal} | Age: ${age} | Height: ${heightCm}cm | Weight: ${weightKg}kg | BMI: ${bmi.toFixed(1)} (${bmiCategory}) | Target: ${targetCalories} kcal/day | Suggested: ${programTitle} | Preferred Studio: ${selectedBranch}`;

    return {
      bmi: bmi.toFixed(1),
      bmiCategory,
      bmiColorClass,
      targetCalories: targetCalories.toLocaleString('en-IN'),
      programTitle,
      programNote,
      whatsappUrl: buildWhatsAppUrl(whatsappMessage),
    };
  }, [age, heightCm, weightKg, selectedGoal, selectedBranch]);

  return (
    <section
      id="calculator"
      className="py-section-sm md:py-section-lg bg-surface-container-low border-b border-outline scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm text-primary uppercase tracking-widest">
            PERSONALIZED BLUEPRINT
          </span>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface uppercase text-balance">
            3D FITNESS GOAL &amp; CALORIE CALCULATOR
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Dial in your metrics below to get your instant BMI, daily calorie target, and
            recommended Fit Republic program.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl p-gutter-lg md:p-gutter-xl rounded-xl bg-surface-container border border-outline-gold shadow-2xl">
          {/* Left Controls */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            {/* Age Slider */}
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="calc-age"
                  className="font-label text-label-md text-on-surface uppercase"
                >
                  Age (Years)
                </label>
                <span className="font-mono text-mono-md text-primary tabular-nums">
                  {age} yrs
                </span>
              </div>
              <input
                id="calc-age"
                type="range"
                min={16}
                max={65}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="gold-slider w-full cursor-pointer"
              />
            </div>

            {/* Height Slider */}
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="calc-height"
                  className="font-label text-label-md text-on-surface uppercase"
                >
                  Height (cm)
                </label>
                <span className="font-mono text-mono-md text-primary tabular-nums">
                  {heightCm} cm
                </span>
              </div>
              <input
                id="calc-height"
                type="range"
                min={140}
                max={210}
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="gold-slider w-full cursor-pointer"
              />
            </div>

            {/* Weight Slider */}
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="calc-weight"
                  className="font-label text-label-md text-on-surface uppercase"
                >
                  Weight (kg)
                </label>
                <span className="font-mono text-mono-md text-primary tabular-nums">
                  {weightKg} kg
                </span>
              </div>
              <input
                id="calc-weight"
                type="range"
                min={40}
                max={130}
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="gold-slider w-full cursor-pointer"
              />
            </div>

            {/* Goal Selection */}
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-on-surface uppercase">
                Primary Fitness Goal
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                {GOALS.map((goal) => {
                  const active = selectedGoal === goal;
                  return (
                    <button
                      key={goal}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedGoal(goal)}
                      className={`px-gutter-md py-3 rounded font-headline text-label-lg uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface-container-high text-on-surface-variant border-outline hover:border-primary hover:text-on-surface'
                      }`}
                    >
                      {goal}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Preferred Branch */}
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-on-surface uppercase">
                Preferred Indore Studio
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                {BRANCH_OPTIONS.map((branch) => {
                  const active = selectedBranch === branch;
                  return (
                    <button
                      key={branch}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedBranch(branch)}
                      className={`px-gutter-md py-3 rounded bg-surface-container-high font-label text-label-md border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'text-primary border-primary'
                          : 'text-on-surface-variant border-outline hover:border-primary hover:text-on-surface'
                      }`}
                    >
                      {branch}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Output Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-gutter-lg p-gutter-lg rounded-lg bg-surface-container-high border border-outline">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between border-b border-outline pb-3">
                <span className="font-label text-label-sm text-primary uppercase tracking-widest">
                  YOUR LIVE SNAPSHOT
                </span>
                <BarChart3 className="w-5 h-5 text-primary" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-2 gap-gutter-md">
                <div className="p-gutter-md rounded bg-surface-container border border-outline flex flex-col gap-1">
                  <span className="font-label text-label-sm text-on-surface-variant uppercase">
                    BMI Score
                  </span>
                  <span className="font-headline text-headline-lg text-on-surface tabular-nums">
                    {result.bmi}
                  </span>
                  <span className={`font-label text-label-sm uppercase ${result.bmiColorClass}`}>
                    {result.bmiCategory}
                  </span>
                </div>

                <div className="p-gutter-md rounded bg-surface-container border border-outline flex flex-col gap-1">
                  <span className="font-label text-label-sm text-on-surface-variant uppercase">
                    Daily Target
                  </span>
                  <span className="font-headline text-headline-lg text-primary tabular-nums">
                    {result.targetCalories}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant uppercase">
                    kcal / day
                  </span>
                </div>
              </div>

              <div className="p-gutter-md rounded bg-surface-container border border-outline-gold flex flex-col gap-1">
                <span className="font-label text-label-sm text-primary uppercase">
                  Recommended Program
                </span>
                <span className="font-headline text-headline-md text-on-surface uppercase">
                  {result.programTitle}
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {result.programNote}
                </p>
              </div>
            </div>

            <a
              href={result.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-4 rounded bg-primary text-on-primary font-headline text-label-lg uppercase tracking-wider transition-all duration-state-change ease-state-change hover:bg-gold-hover hover:-translate-y-0.5 shadow-lg shadow-primary/20 text-center"
            >
              <Send className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Send My Plan to Vineet on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
