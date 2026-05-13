import { Fragment } from 'react'
import Icon from './Icon'

export interface StepsProps {
  steps: string[]
  current: number
}

export default function Steps({ steps, current }: StepsProps) {
  return (
    <div className="kt-steps">
      {steps.map((label, i) => {
        const state = i < current ? 'done' : i === current ? 'active' : ''
        return (
          <Fragment key={i}>
            <div className={`kt-step ${state ? 'kt-step-' + state : ''}`}>
              <span className="kt-step-num">
                {i < current ? <Icon name="check" size={12} stroke={2.5} /> : i + 1}
              </span>
              <span className="kt-step-label">{label}</span>
            </div>
            {i < steps.length - 1 && (
              <span className={`kt-step-sep ${i < current ? 'kt-step-sep-done' : ''}`} />
            )}
          </Fragment>
        )
      })}
    </div>
  )
}
