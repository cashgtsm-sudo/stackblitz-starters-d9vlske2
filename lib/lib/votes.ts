// Simple vote counter using browser memory
export type Vote = {
  design: string
    time: string
    }

    export const addVote = (design: string) => {
      if (typeof window === 'undefined') return
        
          const votes: Vote[] = JSON.parse(localStorage.getItem('votes') || '[]')
            votes.push({ design, time: new Date().toISOString() })
              localStorage.setItem('votes', JSON.stringify(votes))
              }

              export const getVotes = (): Vote[] => {
                if (typeof window === 'undefined') return []
                  return JSON.parse(localStorage.getItem('votes') || '[]')
                  }