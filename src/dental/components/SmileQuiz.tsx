import React, { useState } from 'react';
import { HelpCircle, ArrowRight, ArrowLeft, CheckCircle2, MessageCircle, Sparkles, Calendar, RotateCcw } from 'lucide-react';
import { QUIZ_QUESTIONS, CLINIC_INFO } from '../dentalData';
import { ScrollReveal } from './ScrollReveal';

interface SmileQuizProps {
  onOpenBooking: (treatment?: string) => void;
}

export const SmileQuiz: React.FC<SmileQuizProps> = ({ onOpenBooking }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [completed, setCompleted] = useState<boolean>(false);

  const question = QUIZ_QUESTIONS[currentStep];

  const handleSelectOption = (label: string, recommended: string) => {
    const updatedAnswers = { ...answers, [currentStep]: `${label} (${recommended})` };
    setAnswers(updatedAnswers);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentStep(0);
    setCompleted(false);
  };

  const primaryConcern = answers[0] || 'General Dental Consultation';

  const handleWhatsAppResults = () => {
    let msg = `*Mikael Dental Smile Assessment Results*\n━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `1️⃣ *Primary Concern:* ${answers[0] || 'N/A'}\n`;
    msg += `2️⃣ *Urgency:* ${answers[1] || 'N/A'}\n`;
    msg += `3️⃣ *Anxiety / Comfort Preference:* ${answers[2] || 'N/A'}\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `_Hi Dr. Afreen, based on these quiz results, I would like to know the best time to visit your Paharganj clinic._`;

    window.open(`https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section id="quiz" className="scroll-mt-24 py-20 lg:py-28 bg-[#182026] text-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <ScrollReveal direction="up" className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3">
          <p className="text-[11px] font-bold tracking-widest uppercase text-mikael-teal">
            CLINICAL TRIAGE ASSESSMENT · 60 SECONDS
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white tracking-tight">
            Not sure what your smile needs? Begin our clinical triage.
          </h2>
          <p className="text-sm sm:text-base text-stone-300 max-w-xl mx-auto leading-relaxed">
            Answer 3 quick questions to receive personalized clinical guidance and procedure recommendations from Dr. Afreen Fatima.
          </p>
        </ScrollReveal>

        {/* Quiz Container Box */}
        <div className="bg-[#242D34] rounded-2xl p-6 sm:p-10 border border-slate-700/80 shadow-xl">
          
          {!completed ? (
            <div>
              {/* Progress bar */}
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-700">
                <span className="text-xs font-semibold tracking-wider text-mikael-teal uppercase">
                  Assessment Question {currentStep + 1} of {QUIZ_QUESTIONS.length}
                </span>
                <div className="flex gap-2">
                  {QUIZ_QUESTIONS.map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === currentStep
                          ? 'w-8 bg-mikael-teal'
                          : idx < currentStep
                          ? 'w-3 bg-mikael-teal/60'
                          : 'w-3 bg-slate-600'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Question heading */}
              <div className="mb-6 space-y-1.5">
                <h3 className="text-xl sm:text-2xl font-serif text-white font-normal">
                  {question.question}
                </h3>
                <p className="text-xs sm:text-sm text-stone-300">
                  {question.subtitle}
                </p>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {question.options.map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => handleSelectOption(opt.label, opt.recommendedTreatment)}
                    className="p-5 rounded-xl bg-[#2D3740] hover:bg-[#343F49] active:bg-[#3B4753] border border-slate-700 hover:border-mikael-teal/60 text-left transition-all group cursor-pointer"
                  >
                    <div className="font-semibold text-sm sm:text-base text-white group-hover:text-mikael-teal transition-colors">
                      {opt.label}
                    </div>
                    <p className="text-xs text-stone-300 mt-1 leading-relaxed">
                      {opt.description}
                    </p>
                    <div className="mt-3 text-[11px] font-bold text-mikael-teal flex items-center gap-1">
                      <span>Select This Option</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                ))}
              </div>

              {/* Back button if past step 0 */}
              {currentStep > 0 && (
                <div className="mt-6 flex justify-start">
                  <button
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="min-h-[44px] text-xs text-stone-400 hover:text-white flex items-center gap-1.5 cursor-pointer font-medium"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous Question</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Results Screen */
            <div className="space-y-6 text-center sm:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-mikael-teal flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-mikael-teal" />
                CLINICAL TRIAGE COMPLETE
              </span>

              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-serif text-white font-normal">
                  Recommended Treatment Protocol:
                </h3>
                <p className="text-sm text-stone-300">
                  Based on your selections, Dr. Afreen suggests prioritizing:
                </p>
              </div>

              {/* Highlight Recommendation Card */}
              <div className="bg-[#1C2329] p-6 rounded-xl border border-mikael-teal/30 space-y-4">
                <div className="text-xl font-serif text-mikael-teal font-medium">
                  {primaryConcern}
                </div>
                <div className="grid sm:grid-cols-3 gap-3 text-left pt-2 text-xs text-stone-300">
                  <div className="bg-[#242D34] p-3 rounded-lg border border-slate-700">
                    <span className="text-mikael-teal font-semibold block text-[10px] uppercase">Primary Goal</span>
                    <span className="mt-0.5 block">{answers[0] || 'General Dental Care'}</span>
                  </div>
                  <div className="bg-[#242D34] p-3 rounded-lg border border-slate-700">
                    <span className="text-mikael-teal font-semibold block text-[10px] uppercase">Urgency</span>
                    <span className="mt-0.5 block">{answers[1] || 'Flexible'}</span>
                  </div>
                  <div className="bg-[#242D34] p-3 rounded-lg border border-slate-700">
                    <span className="text-mikael-teal font-semibold block text-[10px] uppercase">Comfort Standard</span>
                    <span className="mt-0.5 block">{answers[2] || 'Standard Gentle Protocol'}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <button
                  onClick={handleWhatsAppResults}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-xs active:scale-98 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-white" />
                  <span>Send Assessment to Dr. Afreen</span>
                </button>

                <button
                  onClick={() => onOpenBooking(primaryConcern)}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3 bg-white hover:bg-stone-100 text-mikael-slate-dark font-bold text-sm rounded-xl flex items-center justify-center gap-2 active:scale-98 transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-mikael-teal" />
                  <span>Reserve Consultation Slot</span>
                </button>

                <button
                  onClick={handleReset}
                  className="min-h-[44px] text-xs text-stone-400 hover:text-white underline p-2 cursor-pointer flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Retake</span>
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};

