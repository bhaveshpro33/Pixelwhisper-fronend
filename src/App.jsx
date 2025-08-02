import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, Copy, Check, AlertCircle, Loader2, Image as ImageIcon, Sun, Moon, Home, Users, Shield, Mail, Phone, MapPin, Github, Twitter, Linkedin, X,Instagram } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('encrypt');
  const [activePage, setActivePage] = useState('home');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [encryptionResult, setEncryptionResult] = useState(null);
  const [decryptedImageUrl, setDecryptedImageUrl] = useState(null);
  const [poeticLine, setPoeticLine] = useState('');
  const [keyPhrase, setKeyPhrase] = useState('');
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showPreviewDialog, setShowPreviewDialog] = useState(false);

  const fileInputRef = useRef(null);
  const downloadLinkRef = useRef(null);
  const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'https://pixelwhisper.onrender.com';
  // Theme effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const showMessage = (message, type) => {
    if (type === 'success') {
      setSuccess(message);
      setError(null);
    } else {
      setError(message);
      setSuccess(null);
    }
    setTimeout(() => {
      setSuccess(null);
      setError(null);
    }, 4000);
  };

  const resetEncryptionState = () => {
    setSelectedFile(null);
    setEncryptionResult(null);
    setError(null);
    setSuccess(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const resetDecryptionState = () => {
    setPoeticLine('');
    setKeyPhrase('');
    setDecryptedImageUrl(null);
    setError(null);
    setSuccess(null);
    setShowPreviewDialog(false);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    resetEncryptionState();
    resetDecryptionState();
  };

  const handlePageChange = (page) => {
    setActivePage(page);
    resetEncryptionState();
    resetDecryptionState();
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        setSelectedFile(file);
        setEncryptionResult(null);
        setError(null);
      } else {
        showMessage('Please select a valid image file', 'error');
      }
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setEncryptionResult(null);
      setError(null);
    }
  };

  const handleEncrypt = async () => {
    if (!selectedFile) {
      showMessage('Please select an image file', 'error');
      return;
    }

    setIsEncrypting(true);
    setError(null);
    setEncryptionResult(null);

    try {
      const formData = new FormData();
      formData.append('image', selectedFile);

      const response = await fetch(`${VITE_BACKEND_URL}/api/encrypt`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Encryption failed: ${response.statusText}`);
      }

      const result = await response.json();
 

      // Simulate a delay to show the loader animation
      await new Promise(resolve => setTimeout(resolve, 1000));

      setEncryptionResult(result);
      showMessage('Image encrypted successfully!', 'success');
    } catch (err) {
      showMessage(err instanceof Error ? err.message : 'Encryption failed', 'error');
    } finally {
      setIsEncrypting(false);
    }
  };

  const handleDecrypt = async () => {
    if (!poeticLine.trim() || !keyPhrase.trim()) {
      showMessage('Please provide both poetic line and key phrase', 'error');
      return;
    }

    setIsDecrypting(true);
    setError(null);

    try {
      const response = await fetch(`${VITE_BACKEND_URL}/api/decrypt`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          encryptedLine: poeticLine.trim(),
          encrytedKey: keyPhrase.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(` test Decryption failed: ${response.statusText} `);
      }

      const result = await response.blob();
      

      const imageUrl = URL.createObjectURL(result);

      setDecryptedImageUrl(imageUrl);
      setShowPreviewDialog(true);
      showMessage('Image decrypted successfully!', 'success');
    } catch (err) {
      showMessage(err instanceof Error ? err.message : 'Decryption failed', 'error');
    } finally {
      setIsDecrypting(false);
    }
  };

  const copyToClipboard = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {
      showMessage('Failed to copy to clipboard', 'error');
    }
  };

  const downloadImage = () => {
    if (decryptedImageUrl && downloadLinkRef.current) {
      downloadLinkRef.current.href = decryptedImageUrl;
      downloadLinkRef.current.download = `decrypted-image-${Date.now()}.jpg`;
      downloadLinkRef.current.click();
    }
  };

  const closePreviewDialog = () => {
    setShowPreviewDialog(false);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900 transition-colors duration-300">
        {/* Header */}
        <header className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 sticky top-0 z-50 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Logo */}
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 rounded-lg flex items-center justify-center shadow-lg">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  PixelWhisper
                </h1>
              </div>

              {/* Navigation */}
              <nav className="hidden md:flex items-center space-x-8">
                <button
                  onClick={() => handlePageChange('home')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${activePage === 'home'
                    ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20'
                    : 'text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`}
                >
                  <Home className="w-4 h-4" />
                  <span>Home</span>
                </button>
                <button
                  onClick={() => handlePageChange('about')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${activePage === 'about'
                    ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20'
                    : 'text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`}
                >
                  <Users className="w-4 h-4" />
                  <span>About Us</span>
                </button>
              </nav>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-white/60 dark:bg-gray-800/60 text-gray-600 dark:text-gray-300 hover:bg-white/80 dark:hover:bg-gray-700/80 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm border border-gray-200/30 dark:border-gray-600/30"
              >
                {isDarkMode ? (
                  <Sun className="w-5 h-5 animate-spin-slow" />
                ) : (
                  <Moon className="w-5 h-5 animate-pulse" />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="py-8 px-4">
          {activePage === 'home' ? (
            <div className="max-w-4xl mx-auto">
              {/* Hero Section */}
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                  Secure Image Encryption
                </h2>
                <p className="text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
                  Transform your images into poetic whispers with advanced Two Fish encryption technology
                </p>
              </div>

              {/* Tab Navigation */}
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-1 mb-8 max-w-md mx-auto transition-colors duration-300">
                <div className="flex relative">
                  <button
                    onClick={() => handleTabChange('encrypt')}
                    className={`flex-1 px-6 py-3 text-sm font-medium rounded-xl transition-all duration-300 ${activeTab === 'encrypt'
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg transform scale-105'
                      : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                  >
                    Encryption
                  </button>
                  <button
                    onClick={() => handleTabChange('decrypt')}
                    className={`flex-1 px-6 py-3 text-sm font-medium rounded-xl transition-all duration-300 ${activeTab === 'decrypt'
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg transform scale-105'
                      : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                  >
                    Decryption
                  </button>
                </div>
              </div>

              {/* Notification Messages */}
              {(success || error) && (
                <div className={`mb-6 p-4 rounded-xl border transition-all duration-300 animate-slideIn ${success
                  ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                  : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
                  }`}>
                  <div className="flex items-center">
                    {success ? (
                      <Check className="w-5 h-5 mr-2" />
                    ) : (
                      <AlertCircle className="w-5 h-5 mr-2" />
                    )}
                    {success || error}
                  </div>
                </div>
              )}

              {/* Encryption Tab */}
              {activeTab === 'encrypt' && (
                <div className="space-y-6 animate-fadeIn">
                  {/* File Upload Card */}
                  <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 p-6 transition-colors duration-300">
                    <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Upload Image</h3>

                    <div
                      className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${dragOver
                        ? 'border-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 scale-105'
                        : selectedFile
                          ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/20'
                          : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
                        }`}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                    >
                      {selectedFile ? (
                        <div className="space-y-4 animate-fadeIn">
                          <div className="w-16 h-16 mx-auto bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center">
                            <ImageIcon className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                          </div>
                          <div>
                            <p className="text-lg font-medium text-gray-900 dark:text-white">{selectedFile.name}</p>
                            <p className="text-gray-500 dark:text-gray-400">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                          </div>
                          <button
                            onClick={resetEncryptionState}
                            className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors"
                          >
                            Change file
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="w-16 h-16 mx-auto bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                            <Upload className="w-8 h-8 text-gray-400 dark:text-gray-500" />
                          </div>
                          <div>
                            <p className="text-lg font-medium text-gray-900 dark:text-white">Drop your image here</p>
                            <p className="text-gray-500 dark:text-gray-400">or click to browse</p>
                          </div>
                          <button
                            onClick={() => fileInputRef.current?.click()}
                            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-all duration-200 transform hover:scale-105"
                          >
                            Choose File
                          </button>
                        </div>
                      )}
                    </div>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                    />

                    <button
                      onClick={handleEncrypt}
                      disabled={!selectedFile || isEncrypting}
                      className="w-full mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-6 rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2 transform hover:scale-105 disabled:transform-none shadow-lg"
                    >
                      {isEncrypting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Encrypting...</span>
                        </>
                      ) : (
                        <span>Encrypt Image</span>
                      )}
                    </button>
                  </div>

                  {/* Encryption Results */}
                  {encryptionResult && (
                    <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 p-6 animate-slideUp transition-colors duration-300">
                      <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Encryption Results</h4>

                      <div className="space-y-4">
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-xl p-4 transition-colors duration-300 border border-blue-100 dark:border-gray-600">
                          <div className="flex items-center justify-between mb-2">
                            <label className="font-medium text-gray-700 dark:text-gray-300">Poetic Line</label>
                            <button
                              onClick={() => copyToClipboard(encryptionResult.encryptedLine, 'poeticLine')}
                              className="p-2 text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200 rounded-lg hover:bg-white dark:hover:bg-gray-600 transform hover:scale-110"
                            >
                              {copiedField === 'poeticLine' ? (
                                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                          <p className="text-gray-900 dark:text-white bg-white dark:bg-gray-800 p-3 rounded-lg transition-colors duration-300">{encryptionResult.encryptedLine}</p>
                        </div>

                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-600 rounded-xl p-4 transition-colors duration-300 border border-purple-100 dark:border-gray-600">
                          <div className="flex items-center justify-between mb-2">
                            <label className="font-medium text-gray-700 dark:text-gray-300">Key Phrase</label>
                            <button
                              onClick={() => copyToClipboard(encryptionResult.encrytedKey, 'keyPhrase')}
                              className="p-2 text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200 rounded-lg hover:bg-white dark:hover:bg-gray-600 transform hover:scale-110"
                            >
                              {copiedField === 'keyPhrase' ? (
                                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                          <p className="text-gray-900 dark:text-white bg-white dark:bg-gray-800 p-3 rounded-lg transition-colors duration-300">{encryptionResult.encrytedKey}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Decryption Tab */}
              {activeTab === 'decrypt' && (
                <div className="space-y-6 animate-fadeIn">
                  {/* Decryption Form */}
                  <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 p-6 transition-colors duration-300">
                    <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Decrypt Image</h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Poetic Line
                        </label>
                        <textarea
                          value={poeticLine}
                          onChange={(e) => setPoeticLine(e.target.value)}
                          placeholder="Enter the poetic line from encryption..."
                          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 resize-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                          rows={3}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Key Phrase
                        </label>
                        <textarea
                          value={keyPhrase}
                          onChange={(e) => setKeyPhrase(e.target.value)}
                          placeholder="Enter the key phrase from encryption..."
                          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 resize-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                          rows={3}
                        />
                      </div>
                    </div>

                    <button
                      onClick={handleDecrypt}
                      disabled={!poeticLine.trim() || !keyPhrase.trim() || isDecrypting}
                      className="w-full mt-6 bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 px-6 rounded-xl font-medium hover:from-emerald-700 hover:to-teal-700 disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2 transform hover:scale-105 disabled:transform-none shadow-lg"
                    >
                      {isDecrypting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Decrypting...</span>
                        </>
                      ) : (
                        <span>Decrypt Image</span>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Preview Dialog */}
              {showPreviewDialog && decryptedImageUrl && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fadeIn">
                  <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-slideUp">

                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Decrypted Image Preview
                      </h3>
                      <button
                        onClick={closePreviewDialog}
                        className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Scrollable Image Content */}
                    <div className="flex-1 overflow-auto p-4">
                      <div className="bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 rounded-xl p-2 border border-gray-200/50 dark:border-gray-600/50">
                        <img
                          src={decryptedImageUrl}
                          alt="Decrypted"
                          className="max-w-full h-auto rounded-lg mx-auto shadow-lg"
                        />
                      </div>
                    </div>

                    {/* Footer with Buttons */}
                    <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex justify-center space-x-4 bg-white dark:bg-gray-800">
                      <button
                        onClick={downloadImage}
                        className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-6 py-3 rounded-lg hover:from-amber-700 hover:to-orange-700 transition-all duration-200 flex items-center space-x-2 transform hover:scale-105 shadow-lg"
                      >
                        <Download className="w-5 h-5" />
                        <span>Download Image</span>
                      </button>
                      <button
                        onClick={closePreviewDialog}
                        className="bg-gradient-to-r from-gray-600 to-gray-700 text-white px-6 py-3 rounded-lg hover:from-gray-700 hover:to-gray-800 transition-all duration-200 transform hover:scale-105 shadow-lg"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              )}

            </div>
          ) : (
            /* About Page */
            <div className="max-w-4xl mx-auto animate-fadeIn">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                  About PixelWhisper
                </h2>
                <p className="text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
                  Pioneering the future of secure image encryption with poetic elegance
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 p-8 transition-colors duration-300">
                  <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center mb-4">
                    <Shield className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Our Mission</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    To provide cutting-edge Two Fish encryption technology that transforms your precious images into secure,
                    poetic whispers while maintaining the highest standards of data protection and user privacy.
                  </p>
                </div>

                <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 p-8 transition-colors duration-300">
                  <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center mb-4">
                    <ImageIcon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Innovation</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    We combine advanced cryptographic techniques with creative expression, turning complex encryption
                    keys into memorable poetic phrases that are both secure and beautiful.
                  </p>
                </div>
              </div>

              <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 p-8 transition-colors duration-300">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 text-center">Why Choose PixelWhisper?</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Shield className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Military-Grade Security</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">Advanced Two Fish encryption ensures your images are protected with industry-standard security.</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ImageIcon className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Intuitive Design</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">Beautiful, user-friendly interface that makes complex encryption simple and accessible.</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-8 h-8 text-green-600 dark:text-green-400" />
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Privacy First</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">Your images never leave your control. All processing happens securely on your device.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-t border-gray-200/50 dark:border-gray-700/50 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid md:grid-cols-4 gap-8">
              {/* Company Info */}
              <div className="md:col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 rounded-lg flex items-center justify-center shadow-lg">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    PixelWhisper
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4 max-w-md">
                  Transforming image security through advanced Two Fish encryption and poetic elegance.
                  Your privacy is our priority, your data is your own.
                </p>
                <div className="flex space-x-4">
                  <a href="https://github.com/bhaveshpro33" className="text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" target='_blank'>
                    <Github className="w-5 h-5" />
                  </a>
                  <a href="https://www.instagram.com/bhavesh._.kondaskar/" className="text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" target='_blank'>
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="https://www.linkedin.com/in/bhavesh-kondaskar/" className="text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" target='_blank'>
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  <li>
                    <button
                      onClick={() => handlePageChange('home')}
                      className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    >
                      Home
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handlePageChange('about')}
                      className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    >
                      About Us
                    </button>
                  </li>
                  <li>
                    <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                      Terms of Service
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Contact</h4>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                    <Mail className="w-4 h-4" />
                    <span>bhaveshkondaskar34@outlook.com</span>
                  </li>
                  
                  <li className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                    <MapPin className="w-4 h-4" />
                    <span>Ahmedabad, Gujarat, India</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-8 text-center">
              <p className="text-gray-600 dark:text-gray-300">
                © 2025 PixelWhisper. All rights reserved. Built with ❤️ for secure image encryption.
              </p>
            </div>
          </div>
        </footer>

        {/* Hidden download link */}
        <a ref={downloadLinkRef} className="hidden" />
      </div>
    </div>
  );
}

export default App;