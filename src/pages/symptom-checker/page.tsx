
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface Message {
  id: number;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

interface SymptomAnalysis {
  possibleCauses: string[];
  severityScore: number;
  recommendedTests: string[];
  suggestedSpecialty: string;
  nextSteps: string[];
}

export default function SymptomChecker() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: 'ai',
      content: "Hello! I'm your AI health assistant. Please describe your symptoms in detail. Remember, this is for informational purposes only and not a medical diagnosis.",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<SymptomAnalysis | null>(null);
  const [showReport, setShowReport] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const commonSymptoms = [
    'Headache', 'Fever', 'Cough', 'Sore throat', 'Fatigue',
    'Nausea', 'Stomach pain', 'Back pain', 'Dizziness'
  ];

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      type: 'user',
      content: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsAnalyzing(true);

    // Simulate AI analysis
    setTimeout(() => {
      const aiResponse: Message = {
        id: messages.length + 2,
        type: 'ai',
        content: "I understand you're experiencing these symptoms. Let me analyze this information for you...",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiResponse]);

      // Simulate analysis results
      setTimeout(() => {
        const mockAnalysis: SymptomAnalysis = {
          possibleCauses: [
            'Viral upper respiratory infection',
            'Common cold',
            'Seasonal allergies',
            'Stress-related symptoms'
          ],
          severityScore: 3,
          recommendedTests: [
            'Complete Blood Count (CBC)',
            'Throat swab culture',
            'Allergy panel'
          ],
          suggestedSpecialty: 'General Medicine',
          nextSteps: [
            'Rest and stay hydrated',
            'Monitor symptoms for 24-48 hours',
            'Consult a doctor if symptoms worsen',
            'Consider over-the-counter pain relief'
          ]
        };

        setAnalysis(mockAnalysis);
        setIsAnalyzing(false);

        const analysisMessage: Message = {
          id: messages.length + 3,
          type: 'ai',
          content: "Based on your symptoms, I've prepared a detailed analysis. You can view the complete report below.",
          timestamp: new Date()
        };

        setMessages(prev => [...prev, analysisMessage]);
      }, 2000);
    }, 1000);
  };

  const handleSymptomClick = (symptom: string) => {
    setInputText(prev => prev ? `${prev}, ${symptom}` : symptom);
  };

  const generateReport = () => {
    setShowReport(true);
    navigate('/report', { state: { analysis, symptoms: inputText } });
  };

  const getSeverityColor = (score: number) => {
    if (score <= 2) return 'text-green-600 bg-green-100';
    if (score <= 4) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getSeverityText = (score: number) => {
    if (score <= 2) return 'Mild';
    if (score <= 4) return 'Moderate';
    return 'Severe';
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigate('/dashboard')}
              className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <i className="ri-arrow-left-line text-gray-600"></i>
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-800">AI Symptom Checker</h1>
              <p className="text-sm text-gray-600">Powered by medical AI</p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 max-w-md mx-auto w-full px-4 py-4 overflow-y-auto">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                  message.type === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-800 shadow-sm'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p className={`text-xs mt-1 ${
                  message.type === 'user' ? 'text-blue-200' : 'text-gray-500'
                }`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}

          {isAnalyzing && (
            <div className="flex justify-start">
              <div className="bg-white text-gray-800 shadow-sm px-4 py-3 rounded-2xl">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <span className="text-sm text-gray-600">Analyzing symptoms...</span>
                </div>
              </div>
            </div>
          )}

          {analysis && (
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-800">Analysis Results</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(analysis.severityScore)}`}>
                  {getSeverityText(analysis.severityScore)}
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Possible Causes:</h4>
                  <ul className="space-y-1">
                    {analysis.possibleCauses.map((cause, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-center">
                        <i className="ri-arrow-right-s-line text-blue-600 mr-1"></i>
                        {cause}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Recommended Tests:</h4>
                  <ul className="space-y-1">
                    {analysis.recommendedTests.map((test, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-center">
                        <i className="ri-test-tube-line text-green-600 mr-2"></i>
                        {test}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Suggested Specialty:</h4>
                  <p className="text-sm text-blue-600 font-medium">{analysis.suggestedSpecialty}</p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <button
                  onClick={generateReport}
                  className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
                >
                  Generate Full Report
                </button>
                <button
                  onClick={() => navigate('/appointments')}
                  className="w-full border border-blue-600 text-blue-600 py-3 rounded-xl font-medium hover:bg-blue-50 transition-colors"
                >
                  Book Appointment
                </button>
              </div>

              <div className="mt-4 p-3 bg-yellow-50 rounded-xl">
                <p className="text-xs text-yellow-800">
                  <i className="ri-information-line mr-1"></i>
                  This analysis is for informational purposes only and should not replace professional medical advice.
                </p>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Quick Symptoms */}
      {messages.length === 1 && (
        <div className="max-w-md mx-auto w-full px-4 py-4">
          <p className="text-sm text-gray-600 mb-3">Quick select common symptoms:</p>
          <div className="flex flex-wrap gap-2">
            {commonSymptoms.map((symptom) => (
              <button
                key={symptom}
                onClick={() => handleSymptomClick(symptom)}
                className="px-3 py-2 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200 transition-colors"
              >
                {symptom}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center space-x-3">
            <div className="flex-1 relative">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Describe your symptoms..."
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={isAnalyzing}
              />
            </div>
            <button
              onClick={handleSendMessage}
              disabled={!inputText.trim() || isAnalyzing}
              className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                inputText.trim() && !isAnalyzing
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-200 text-gray-400'
              }`}
            >
              <i className="ri-send-plane-line"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
