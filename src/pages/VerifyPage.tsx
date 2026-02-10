import React, { useState } from 'react';
import {
  QrCode,
  Shield,
  CheckCircle,
  Search,
  Lock,
  Smartphone } from
'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
interface VerifyPageProps {
  onNavigate: (page: string) => void;
}
export function VerifyPage({ onNavigate }: VerifyPageProps) {
  const [activeTab, setActiveTab] = useState<'qr' | 'hash'>('qr');
  const [inputValue, setInputValue] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<
    'success' | 'error' | null>(
    null);
  const handleVerify = () => {
    if (!inputValue) return;
    setIsVerifying(true);
    setVerificationResult(null);
    // Simulate verification
    setTimeout(() => {
      setIsVerifying(false);
      setVerificationResult('success');
    }, 1500);
  };
  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      <Header onNavigate={onNavigate} activePage="verify" />

      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full">
        <div className="text-center mb-8 sm:mb-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-blue-900">
            Verify Election Results
          </h1>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto text-sm sm:text-base px-2">
            Verify the authenticity of election results using QR codes from
            physical result sheets or cryptographic hashes from the
            blockchain-inspired audit trail.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8 sm:mb-12">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => {
                setActiveTab('qr');
                setVerificationResult(null);
                setInputValue('');
              }}
              className={`flex-1 py-3 sm:py-4 text-sm font-medium border-b-2 transition-colors flex items-center justify-center ${activeTab === 'qr' ? 'border-blue-500 text-blue-600 bg-blue-50' : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}>

              <QrCode className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5 sm:mr-2" />
              <span className="hidden xs:inline">QR</span> Code
            </button>
            <button
              onClick={() => {
                setActiveTab('hash');
                setVerificationResult(null);
                setInputValue('');
              }}
              className={`flex-1 py-3 sm:py-4 text-sm font-medium border-b-2 transition-colors flex items-center justify-center ${activeTab === 'hash' ? 'border-blue-500 text-blue-600 bg-blue-50' : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}>

              <Lock className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5 sm:mr-2" />
              <span className="hidden xs:inline">Crypto</span> Hash
            </button>
          </div>

          <div className="p-5 sm:p-8">
            {activeTab === 'qr' ?
            <div className="max-w-xl mx-auto">
                <div className="text-center mb-6 sm:mb-8">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Smartphone className="w-7 h-7 sm:w-8 sm:h-8 text-blue-600" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                    Scan QR Code
                  </h2>
                  <p className="text-gray-500 mt-1 text-sm sm:text-base">
                    Enter the QR code value from the physical result sheet, or
                    use your device camera to scan.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      QR Code Value
                    </label>
                    <div className="relative">
                      <input
                      type="text"
                      className="block w-full border-gray-300 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3 sm:p-3.5 border text-base"
                      placeholder="e.g. PU-009-RIV-ELE-738291"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)} />

                      <QrCode className="absolute right-3 top-3 text-gray-400 w-5 h-5" />
                    </div>
                  </div>

                  <button
                  onClick={handleVerify}
                  disabled={isVerifying || !inputValue}
                  className="w-full bg-blue-900 text-white py-3.5 rounded-xl font-bold hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-h-[48px] touch-active">

                    {isVerifying ? 'Verifying...' : 'Verify QR Code'}
                  </button>
                </div>

                <div className="mt-6 sm:mt-8 bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <h3 className="font-bold text-gray-900 text-sm mb-2">
                    How it works:
                  </h3>
                  <ol className="list-decimal list-inside text-sm text-gray-600 space-y-1">
                    <li>
                      Locate the QR code on the physical polling unit result
                      sheet
                    </li>
                    <li>Enter the code value or scan it with your camera</li>
                    <li>
                      System retrieves the digital record from our database
                    </li>
                    <li>Compare the data to ensure authenticity</li>
                  </ol>
                </div>
              </div> :

            <div className="max-w-xl mx-auto">
                <div className="text-center mb-6 sm:mb-8">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Lock className="w-7 h-7 sm:w-8 sm:h-8 text-purple-600" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                    Verify Hash
                  </h2>
                  <p className="text-gray-500 mt-1 text-sm sm:text-base">
                    Enter the cryptographic hash string to verify data integrity
                    against the blockchain ledger.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Hash String
                    </label>
                    <input
                    type="text"
                    className="block w-full border-gray-300 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3 sm:p-3.5 border font-mono text-xs sm:text-sm"
                    placeholder="0x7f83b1657ff1fc53..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)} />

                  </div>

                  <button
                  onClick={handleVerify}
                  disabled={isVerifying || !inputValue}
                  className="w-full bg-blue-900 text-white py-3.5 rounded-xl font-bold hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-h-[48px] touch-active">

                    {isVerifying ? 'Verifying...' : 'Verify Hash'}
                  </button>
                </div>
              </div>
            }

            {/* Verification Result Simulation */}
            {verificationResult === 'success' &&
            <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-green-50 border border-green-200 rounded-xl animate-in fade-in slide-in-from-bottom-4">
                <div className="flex items-start sm:items-center mb-4">
                  <CheckCircle className="w-7 h-7 sm:w-8 sm:h-8 text-green-600 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-green-900">
                      Verification Successful
                    </h3>
                    <p className="text-green-700 text-sm">
                      The record matches our secure database.
                    </p>
                  </div>
                </div>
                <div className="bg-white p-3 sm:p-4 rounded-lg border border-green-100 text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <span className="text-gray-500">Polling Unit:</span>
                    <span className="font-medium">
                      Eleme Ward C (PU-009-RIV-ELE)
                    </span>
                    <span className="text-gray-500">Timestamp:</span>
                    <span className="font-medium">Feb 15, 19:50</span>
                    <span className="text-gray-500">Status:</span>
                    <span className="font-bold text-green-600">Verified</span>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-200 flex items-start">
            <div className="p-2.5 sm:p-3 bg-blue-50 rounded-lg mr-3 sm:mr-4 flex-shrink-0">
              <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-blue-700" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1 text-sm sm:text-base">Tamper-Evident</h3>
              <p className="text-xs sm:text-sm text-gray-600">
                All results are protected with cryptographic hashing to detect
                any modifications.
              </p>
            </div>
          </div>
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-200 flex items-start">
            <div className="p-2.5 sm:p-3 bg-green-50 rounded-lg mr-3 sm:mr-4 flex-shrink-0">
              <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                Independently Verifiable
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Anyone can verify results without special access or permissions.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>);

}