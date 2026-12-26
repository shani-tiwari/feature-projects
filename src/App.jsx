/* eslint-disable no-unused-vars */

import FileExplorer from "./components/FileExplorer/FileExp";



export default function App() {

  return (
    <>
      <main className='bg-zinc-700 relative w-screen min-h-dvh flex items-center justify-center gap-4'>
        <FileExplorer/>
      </main>
    </>
  )
};

const data = Array.from({length: 400}, (_, i) => i+1);



function handleRatingVhange(value){
  console.log("rating is", value);
}


// function handleOTPComplete(otp){
//   console.log("otp", otp);
// }
