// Backup Audio System for Tamil Quiz
class TamilAudioBackup {
  constructor() {
    this.audioContext = null
    this.isSupported = false
    this.init()
  }

  init() {
    try {
      // Try to create audio context
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)()
      this.isSupported = true
      console.log("Audio backup system initialized")
    } catch (error) {
      console.warn("Audio backup not supported:", error)
    }
  }

  // Generate a simple tone for Tamil words (as a last resort)
  generateToneForWord(word) {
    if (!this.isSupported) return false

    try {
      // Resume audio context if suspended
      if (this.audioContext.state === "suspended") {
        this.audioContext.resume()
      }

      // Create a simple tone pattern based on word length
      const duration = Math.max(1, word.length * 0.2)
      const frequency = 440 // A4 note

      const oscillator = this.audioContext.createOscillator()
      const gainNode = this.audioContext.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(this.audioContext.destination)

      oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime)
      oscillator.type = "sine"

      gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration)

      oscillator.start(this.audioContext.currentTime)
      oscillator.stop(this.audioContext.currentTime + duration)

      return true
    } catch (error) {
      console.error("Audio backup failed:", error)
      return false
    }
  }
}

// Add to global scope
window.tamilAudioBackup = new TamilAudioBackup()
