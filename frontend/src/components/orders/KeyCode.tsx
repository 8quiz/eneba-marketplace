import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useToast } from '../../context/toastContext'
import { copyText } from '../../lib/clipboard'

const FEEDBACK_MS = 2000

export function KeyCode({ code }: { code: string }) {
  const { showToast } = useToast()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), FEEDBACK_MS)
    return () => clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    if (await copyText(code)) {
      setCopied(true)
      showToast(`Key ${code} copied to clipboard`)
    } else {
      showToast('Copying is blocked here. Select the key and copy it manually.', 'error')
    }
  }

  return (
    <div className="flex items-stretch border border-mint/60">
      <code className="flex flex-1 items-center bg-black/30 px-3 py-2 font-mono text-[15px] font-bold tracking-wider select-all">
        {code}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy key ${code}`}
        className={`flex min-w-[112px] items-center justify-center gap-1.5 px-3 text-[13px] font-extrabold transition-colors ${
          copied ? 'bg-teal text-black' : 'bg-mint text-surface hover:bg-[#8cf0d6]'
        }`}
      >
        {copied ? <Check size={15} strokeWidth={3} /> : <Copy size={15} />}
        {copied ? 'Copied!' : 'Copy key'}
      </button>
    </div>
  )
}
