import * as React from 'react'
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@/components/ui/input-otp'

// Demos for content/components/input-otp.mdx.

export function InputOTPVerification() {
  const [value, setValue] = React.useState('')
  return (
    <div className="grid gap-3">
      <InputOTP maxLength={6} value={value} onChange={setValue} aria-label="Verification code">
        <InputOTPGroup>
          {[0, 1, 2].map((index) => (
            <InputOTPSlot key={index} index={index} />
          ))}
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          {[3, 4, 5].map((index) => (
            <InputOTPSlot key={index} index={index} />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <p className="text-small text-muted-foreground">{value === '' ? 'Enter your code.' : `Entered: ${value}`}</p>
    </div>
  )
}
