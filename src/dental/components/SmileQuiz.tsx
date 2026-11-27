import React, { useState } from 'react';
import { HelpCircle, ArrowRight, ArrowLeft, CheckCircle2, MessageCircle, Sparkles, Calendar, RotateCcw } from 'lucide-react';
import { QUIZ_QUESTIONS, CLINIC_INFO } from '../dentalData';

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
    <section id="quiz" className="scroll-mt-24 py-16 lg:py-24 bg-gradient-to-br from-mikael-slate-dark via-mikael-slate-900 to-mikael-charcoal text-white relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-mikael-teal/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-mikael-teak/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-mikael-teal-soft/20 border border-mikael-teal/30 text-xs font-bold text-mikael-teal uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            60-Second Smile Assessment
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Not sure what your smile needs? Find out in 3 taps.
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Answer 3 quick questions to receive personalized treatment options and clinical guidance from Dr. Afreen.
          </p>
        </div>

        {/* Quiz Container Box */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-4 sm:p-10 border border-white/15 shadow-2xl">
          
          {!completed ? (
            <div>
              {/* Progress bar */}
              <div className="flex items-center justify-between mb-6 sm:mb-8">
                <span className="text-xs font-bold tracking-wider text-mikael-teal uppercase">
                  Step {currentStep + 1} of {QUIZ_QUESTIONS.length}
                </span>
                <div className="flex gap-1.5">
                  {QUIZ_QUESTIONS.map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === currentStep
                          ? 'w-8 bg-mikael-teal'
                          : idx < currentStep
                          ? 'w-3 bg-mikael-teal/60'
                          : 'w-3 bg-white/20'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Question heading */}
              <div className="mb-5 sm:mb-6 space-y-1">
                <h3 className="text-lg sm:text-2xl font-bold text-white">
                  {question.question}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  {question.subtitle}
                </p>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                {question.options.map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => handleSelectOption(opt.label, opt.recommendedTreatment)}
                    className="p-4 sm:p-5 rounded-2xl bg-white/5 hover:bg-white/15 active:bg-white/20 border border-white/10 hover:border-mikael-teal/50 text-left transition-all group cursor-pointer min-h-[52px]"
                  >
                    <div className="font-bold text-sm sm:text-base text-white group-hover:text-mikael-teal transition-colors">
                      {opt.label}
                    </div>
                    <p className="text-xs text-slate-300 mt-1">
                      {opt.description}
                    </p>
                    <div className="mt-2.5 sm:mt-3 text-[11px] font-semibold text-mikael-teal flex items-center gap-1">
                      <span>Select</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                ))}
              </div>

              {/* Back button if past step 0 */}
              {currentStep > 0 && (
                <div className="mt-5 sm:mt-6 flex justify-start">
                  <button
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="min-h-[44px] text-xs text-mikael-teal hover:text-white flex items-center gap-1.5 cursor-pointer font-medium"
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
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-mikael-teal bg-mikael-teal-soft/20 px-3 py-1 rounded-full border border-mikael-teal/30">
                <CheckCircle2 className="w-4 h-4 text-mikael-teal" />
                Assessment Ready
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Here is Dr. Afreen's Recommended Plan:
                </h3>
                <p className="text-sm text-slate-300">
                  Based on your responses, we recommend a focused consultation for:
                </p>
              </div>

              {/* Highlight Recommendation Card */}
              <div className="bg-white/15 p-6 rounded-2xl border border-mikael-teal/30 space-y-3">
                <div className="text-lg font-bold text-mikael-teal">
                  {primaryConcern}
                </div>
                <div className="grid sm:grid-cols-3 gap-3 text-left pt-2 text-xs text-slate-200">
                  <div className="bg-black/20 p-3 rounded-xl">
                    <span className="text-mikael-teal font-semibold block">Primary Goal:</span>
                    <span>{answers[0] || 'General Dental Care'}</span>
                  </div>
                  <div className="bg-black/20 p-3 rounded-xl">
                    <span className="text-mikael-teal font-semibold block">Timing:</span>
                    <span>{answers[1] || 'Flexible'}</span>
                  </div>
                  <div className="bg-black/20 p-3 rounded-xl">
                    <span className="text-mikael-teal font-semibold block">Comfort Protocol:</span>
                    <span>{answers[2] || 'Standard Care'}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <button
                  onClick={handleWhatsAppResults}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 bg-mikael-teal hover:bg-mikael-teal-hover text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg active:scale-98 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-white" />
                  <span>Send Assessment to Dr. Afreen</span>
                </button>

                <button
                  onClick={() => onOpenBooking(primaryConcern)}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 bg-white hover:bg-slate-100 text-mikael-slate-dark font-bold text-sm rounded-xl flex items-center justify-center gap-2 active:scale-98 transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-mikael-teal" />
                  <span>Book Consultation Slot</span>
                </button>

                <button
                  onClick={handleReset}
                  className="min-h-[44px] text-xs text-mikael-teal hover:text-white underline p-2 cursor-pointer flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Retake Quiz</span>
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};
