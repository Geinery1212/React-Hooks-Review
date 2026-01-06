import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { UseDebugReview } from './hooks/UseDebugReview'





createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <App /> */}
    {/* <UseStateReview/> */}
    {/* {<UseEffectReview/>} */}
    {/* {<UseRefReview />} */}
    {/* <UseReducerReview /> */}
    {/* <UseMemoReview/> */}
    {/* <UseCallbackReview/> */}
    {/* <UseLayoutReview/> */}
    {/* <UseImperativeHadle/> */}
    {/* <UseContextReview/> */}
    {<UseDebugReview/>}
  </StrictMode>,
)
