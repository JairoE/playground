'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import LanguageSelector, { languages } from './LanguageSelector'

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
})

interface CodeEditorProps {
  initialCode?: string
  language: string
  onCodeChange: (code: string) => void
  onLanguageChange: (language: string, languageId: number) => void
  onRun: () => void
  problemId: string
}

const defaultCode: Record<string, string> = {
  javascript: `function solution() {
  // Your code here
  return;
}`,
  python: `def solution():
    # Your code here
    return`,
  java: `public class Solution {
    public static void main(String[] args) {
        // Your code here
    }
}`,
  cpp: `#include <iostream>
using namespace std;

int main() {
    // Your code here
    return 0;
}`,
  typescript: `function solution(): void {
  // Your code here
}`,
  go: `package main

import "fmt"

func main() {
    // Your code here
}`,
  rust: `fn main() {
    // Your code here
}`,
}

export default function CodeEditor({
  initialCode,
  language,
  onCodeChange,
  onLanguageChange,
  onRun,
  problemId,
}: CodeEditorProps) {
  const [code, setCode] = useState(initialCode || defaultCode[language] || '')
  const [fontSize, setFontSize] = useState(14)
  const autoSaveTimerRef = useRef<NodeJS.Timeout | null>(null)

  // Load code from localStorage on mount
  useEffect(() => {
    const savedCode = localStorage.getItem(`code_${problemId}_${language}`)
    if (savedCode) {
      setCode(savedCode)
      onCodeChange(savedCode)
    } else if (initialCode) {
      setCode(initialCode)
      onCodeChange(initialCode)
    }
  }, [problemId, language, initialCode, onCodeChange])

  // Auto-save to localStorage every 2 seconds
  useEffect(() => {
    if (autoSaveTimerRef.current) {
      clearInterval(autoSaveTimerRef.current)
    }

    autoSaveTimerRef.current = setInterval(() => {
      localStorage.setItem(`code_${problemId}_${language}`, code)
    }, 2000)

    return () => {
      if (autoSaveTimerRef.current) {
        clearInterval(autoSaveTimerRef.current)
      }
    }
  }, [code, problemId, language])

  const handleEditorChange = (value: string | undefined) => {
    const newCode = value || ''
    setCode(newCode)
    onCodeChange(newCode)
  }

  const handleLanguageChange = (newLanguage: string, languageId: number) => {
    // Save current code before switching
    localStorage.setItem(`code_${problemId}_${language}`, code)
    
    // Load code for new language or use default
    const savedCode = localStorage.getItem(`code_${problemId}_${newLanguage}`)
    const newCode = savedCode || defaultCode[newLanguage] || ''
    
    setCode(newCode)
    onCodeChange(newCode)
    onLanguageChange(newLanguage, languageId)
  }

  const resetToDefault = () => {
    const defaultCodeForLang = defaultCode[language] || ''
    setCode(defaultCodeForLang)
    onCodeChange(defaultCodeForLang)
    localStorage.setItem(`code_${problemId}_${language}`, defaultCodeForLang)
  }

  const handleKeyDown = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault()
      onRun()
    }
  }

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onRun])

  const currentLanguageId = languages.find((l) => l.value === language)?.id || 63

  return (
    <div className="flex flex-col h-full bg-dark-bg">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-dark-panel border-b border-dark-border">
        <div className="flex items-center gap-4">
          <LanguageSelector
            selectedLanguage={language}
            onLanguageChange={handleLanguageChange}
          />
          <div className="flex items-center gap-2">
            <label className="text-sm text-dark-text">Font Size:</label>
            <input
              type="number"
              min="10"
              max="24"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-16 bg-dark-bg border border-dark-border text-dark-text px-2 py-1 rounded text-sm"
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={resetToDefault}
            className="px-3 py-1.5 bg-dark-bg border border-dark-border text-dark-text rounded text-sm hover:bg-dark-accent/20 transition-colors"
          >
            Reset
          </button>
          <button
            onClick={onRun}
            className="px-4 py-1.5 bg-dark-accent text-white rounded text-sm hover:bg-blue-600 transition-colors"
          >
            Run (⌘+Enter)
          </button>
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1">
        <MonacoEditor
          height="100%"
          language={language}
          value={code}
          theme="vs-dark"
          onChange={handleEditorChange}
          options={{
            fontSize,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            wordWrap: 'on',
            lineNumbers: 'on',
            renderLineHighlight: 'all',
            cursorBlinking: 'smooth',
            cursorSmoothCaretAnimation: 'on',
          }}
        />
      </div>
    </div>
  )
}


