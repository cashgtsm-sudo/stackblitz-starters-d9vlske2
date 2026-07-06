'use client'
import { useEffect, useState } from 'react'

export default function VoteNotification() {
  const [show, setShow] = useState(false)

    useEffect(() => {
        // Fake notification for now
            setTimeout(() => setShow(true), 2000)
              }, [])

                if (!show) return null

                  return (
                      <div className="fixed bottom-4 right-4 bg-green-600 px-4 py-2 rounded-lg shadow-lg">
                            Someone just voted! 🎉
                                </div>
                                  )
                                  }