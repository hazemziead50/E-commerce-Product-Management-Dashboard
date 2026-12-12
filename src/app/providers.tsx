import {QueryClient,QueryClientProvider} from '@tanstack/react-query'
import { type ReactNode, useState } from 'react'
interface AppProvidersProps {
children: ReactNode;
}
export function AppProviders({children}:AppProvidersProps) {
    const [queryClient] = useState(
        ()=> new QueryClient({
            defaultOptions:{
                queries:{
                    staleTime: 1000*60,
                    refetchOnWindowFocus:false,
                    retry:1,
                    networkMode: 'always', 
                },
                mutations: {
                    networkMode: 'always',
                },
            }
        })
    )
        return(
       <QueryClientProvider client={queryClient}>
            {children}
            
       </QueryClientProvider>
        )


}