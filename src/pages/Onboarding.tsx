/**
 * OmniLLM - Onboarding Page
 *
 * First-time user experience guiding through:
 * 1. Welcome screen
 * 2. Provider connection
 * 3. First project creation
 * 4. Canvas tutorial
 *
 * @see PRD.md Section 8: First-Time Setup flow
 */

import { useState } from 'react';
import { Zap, Link, FolderPlus, Layout, ArrowRight, Check } from 'lucide-react';
import { Button } from '../components/ui/Button';

interface OnboardingProps {
  onComplete: () => void;
}

type Step = 'welcome' | 'providers' | 'project' | 'tutorial';

export function Onboarding({ onComplete }: OnboardingProps) {
  const [currentStep, setCurrentStep] = useState<Step>('welcome');

  const steps: { id: Step; title: string; icon: React.ReactNode }[] = [
    { id: 'welcome', title: 'Welcome', icon: <Zap className="w-5 h-5" /> },
    { id: 'providers', title: 'Connect', icon: <Link className="w-5 h-5" /> },
    { id: 'project', title: 'Project', icon: <FolderPlus className="w-5 h-5" /> },
    { id: 'tutorial', title: 'Tutorial', icon: <Layout className="w-5 h-5" /> },
  ];

  const currentIndex = steps.findIndex((s) => s.id === currentStep);

  const nextStep = () => {
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1].id);
    } else {
      onComplete();
    }
  };

  const skipOnboarding = () => {
    onComplete();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 flex flex-col">
      {/* Progress */}
      <div className="p-6">
        <div className="max-w-xl mx-auto">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center
                    ${index <= currentIndex
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-400'
                    }
                  `}
                >
                  {index < currentIndex ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    step.icon
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`
                      w-16 h-1 mx-2
                      ${index < currentIndex
                        ? 'bg-blue-500'
                        : 'bg-gray-200 dark:bg-gray-700'
                      }
                    `}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-xl w-full">
          {currentStep === 'welcome' && (
            <div className="text-center">
              <div className="w-24 h-24 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Zap className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Welcome to OmniLLM
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                One browser. All models. Visual prompt orchestration.
              </p>
              <p className="text-gray-500 dark:text-gray-400 mb-8">
                Connect your favorite AI models, create reusable memories and instructions,
                and compose powerful prompts with our visual canvas.
              </p>
            </div>
          )}

          {currentStep === 'providers' && (
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Connect Your First Provider
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                TODO [F001]: Implement provider selection and authentication
              </p>
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                {['ChatGPT', 'Claude', 'Gemini', 'Grok'].map((provider) => (
                  <button
                    key={provider}
                    className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 transition-colors"
                  >
                    <div className="text-lg font-medium text-gray-900 dark:text-white">
                      {provider}
                    </div>
                    <div className="text-sm text-gray-500">Click to connect</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {currentStep === 'project' && (
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Create Your First Project
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                TODO [F007]: Implement project creation form
              </p>
              <div className="max-w-sm mx-auto">
                <p className="text-gray-500">
                  Projects help you organize your work. You can skip this for now
                  and use the default "Personal" project.
                </p>
              </div>
            </div>
          )}

          {currentStep === 'tutorial' && (
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Canvas Basics
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                TODO [F005]: Implement interactive canvas tutorial
              </p>
              <div className="space-y-4 text-left max-w-md mx-auto">
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-memory rounded flex items-center justify-center text-white text-sm font-medium">
                    1
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">
                    Drag memories from the sidebar onto the canvas
                  </p>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-instruction rounded flex items-center justify-center text-white text-sm font-medium">
                    2
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">
                    Connect them to your prompt node
                  </p>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-prompt rounded flex items-center justify-center text-white text-sm font-medium">
                    3
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">
                    Type your prompt and hit execute!
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="mt-8 flex justify-between items-center">
            <Button variant="ghost" onClick={skipOnboarding}>
              Skip for now
            </Button>
            <Button onClick={nextStep} className="flex items-center gap-2">
              {currentIndex === steps.length - 1 ? 'Get Started' : 'Continue'}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
