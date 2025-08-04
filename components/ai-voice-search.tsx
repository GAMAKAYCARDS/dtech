"use client"

import { useState, useRef, useEffect } from "react"
import { Mic, MicOff, Volume2, Sparkles, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface VoiceSearchProps {
  onSearch: (query: string) => void
  isListening: boolean
  onToggleListening: () => void
}

export default function AIVoiceSearch({ onSearch, isListening, onToggleListening }: VoiceSearchProps) {
  const [transcript, setTranscript] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [showVoiceModal, setShowVoiceModal] = useState(false)
  const recognitionRef = useRef<any>(null)

  // Voice commands mapping
  const voiceCommands = {
    "show keyboards": "keyboard",
    "show mice": "mouse", 
    "show audio": "audio",
    "show speakers": "speaker",
    "show accessories": "accessories",
    "show all products": "all",
    "find gaming gear": "gaming",
    "find wireless products": "wireless",
    "find premium products": "premium",
    "show deals": "discount",
    "show in stock": "in stock"
  }

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = true
      recognitionRef.current.lang = 'en-US'

      recognitionRef.current.onstart = () => {
        setIsProcessing(true)
      }

      recognitionRef.current.onresult = (event: any) => {
        let finalTranscript = ''
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript
          }
        }
        
        if (finalTranscript) {
          setTranscript(finalTranscript)
          processVoiceCommand(finalTranscript)
        }
      }

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error)
        setIsProcessing(false)
      }

      recognitionRef.current.onend = () => {
        setIsProcessing(false)
      }
    }
  }, [])

  const processVoiceCommand = (command: string) => {
    const lowerCommand = command.toLowerCase()
    
    // Check for exact voice commands
    for (const [voiceCmd, searchTerm] of Object.entries(voiceCommands)) {
      if (lowerCommand.includes(voiceCmd)) {
        onSearch(searchTerm)
        setShowVoiceModal(false)
        return
      }
    }

    // Process natural language queries
    if (lowerCommand.includes("keyboard") || lowerCommand.includes("mechanical")) {
      onSearch("keyboard")
    } else if (lowerCommand.includes("mouse") || lowerCommand.includes("gaming mouse")) {
      onSearch("mouse")
    } else if (lowerCommand.includes("headphone") || lowerCommand.includes("audio")) {
      onSearch("audio")
    } else if (lowerCommand.includes("speaker")) {
      onSearch("speaker")
    } else if (lowerCommand.includes("accessory") || lowerCommand.includes("key")) {
      onSearch("accessories")
    } else if (lowerCommand.includes("wireless") || lowerCommand.includes("bluetooth")) {
      onSearch("wireless")
    } else if (lowerCommand.includes("gaming") || lowerCommand.includes("game")) {
      onSearch("gaming")
    } else if (lowerCommand.includes("premium") || lowerCommand.includes("high end")) {
      onSearch("premium")
    } else if (lowerCommand.includes("deal") || lowerCommand.includes("discount") || lowerCommand.includes("sale")) {
      onSearch("discount")
    } else {
      // General search
      onSearch(command)
    }

    setShowVoiceModal(false)
  }

  const startListening = () => {
    if (recognitionRef.current) {
      setTranscript("")
      setSuggestions([])
      setShowVoiceModal(true)
      recognitionRef.current.start()
    }
  }

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      setShowVoiceModal(false)
    }
  }

  const handleVoiceButtonClick = () => {
    if (isListening) {
      stopListening()
    } else {
      startListening()
    }
    onToggleListening()
  }

  const generateSuggestions = () => {
    return [
      "Show me keyboards",
      "Find gaming mice", 
      "Show wireless headphones",
      "What's on sale?",
      "Show premium products",
      "Find accessories"
    ]
  }

  return (
    <>
      {/* Voice Search Button */}
      <Button
        onClick={handleVoiceButtonClick}
        variant="ghost"
        size="sm"
        className={`relative p-2 rounded-full transition-all duration-200 ${
          isListening 
            ? "bg-red-500 text-white animate-pulse" 
            : "bg-white/10 text-gray-300 hover:bg-[#F7DD0F]/10 hover:text-[#F7DD0F]"
        }`}
        aria-label="Voice Search"
      >
        {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        {isListening && (
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
        )}
      </Button>

      {/* Voice Modal */}
      {showVoiceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowVoiceModal(false)}
          />
          
          {/* Modal */}
          <div className="relative bg-white dark:bg-gray-900 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl border border-gray-200 dark:border-gray-700">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-r from-[#F7DD0F] to-yellow-400 rounded-full flex items-center justify-center">
                  <Volume2 className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Voice Search
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Speak to search products
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowVoiceModal(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Voice Status */}
            <div className="text-center mb-6">
              <div className={`w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center ${
                isProcessing 
                  ? "bg-red-500 animate-pulse" 
                  : "bg-gray-200 dark:bg-gray-700"
              }`}>
                {isProcessing ? (
                  <Mic className="w-8 h-8 text-white" />
                ) : (
                  <MicOff className="w-8 h-8 text-gray-500" />
                )}
              </div>
              
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                {isProcessing ? "Listening..." : "Click to start listening"}
              </p>
              
              {transcript && (
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 mb-4">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    "{transcript}"
                  </p>
                </div>
              )}
            </div>

            {/* Voice Commands */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                Try saying:
              </h4>
              <div className="grid grid-cols-1 gap-2">
                {generateSuggestions().map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setTranscript(suggestion)
                      processVoiceCommand(suggestion)
                    }}
                    className="text-left p-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                  >
                    "{suggestion}"
                  </button>
                ))}
              </div>
            </div>

            {/* Controls */}
            <div className="flex space-x-3">
              <Button
                onClick={handleVoiceButtonClick}
                className={`flex-1 ${
                  isProcessing 
                    ? "bg-red-500 hover:bg-red-600" 
                    : "bg-[#F7DD0F] text-black hover:bg-[#F7DD0F]/90"
                }`}
              >
                {isProcessing ? (
                  <>
                    <MicOff className="w-4 h-4 mr-2" />
                    Stop Listening
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4 mr-2" />
                    Start Listening
                  </>
                )}
              </Button>
              
              <Button
                onClick={() => setShowVoiceModal(false)}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>

            {/* AI Processing Indicator */}
            {isProcessing && (
              <div className="mt-4 p-3 bg-gradient-to-r from-[#F7DD0F]/10 to-yellow-400/10 rounded-lg border border-[#F7DD0F]/20">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-[#F7DD0F] animate-pulse" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    AI is processing your request...
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
} 