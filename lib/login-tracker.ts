// This saves logins to browser memory. 
// On Vercel it will reset when the site restarts. For real data you'd need a database.

export type Login = {
  username: string
    time: string
    }

    export const trackLogin = (username: string) => {
      if (typeof window === 'undefined') return // Don't run on server
        
          const logins: Login[] = JSON.parse(localStorage.getItem('logins') || '[]')
            logins.push({ username, time: new Date().toISOString() })
              localStorage.setItem('logins', JSON.stringify(logins))
              }

              export const getLogins = (): Login[] => {
                if (typeof window === 'undefined') return []
                  return JSON.parse(localStorage.getItem('logins') || '[]')
                  }