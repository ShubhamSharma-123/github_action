
import { useEffect, useRef, useState } from 'react'
import './App.css'

function OtpVisitor() {
  const [otp, setOtp] = useState('')
  const [digits, setDigits] = useState <string[]>(['','','',''])
  const [isLogin, setLogin] = useState(false)
  const inputRef1 = useRef<HTMLInputElement | null>(null);
  const inputRef2 = useRef<HTMLInputElement | null>(null);
  const inputRef3 = useRef<HTMLInputElement | null>(null);
  const inputRef4 = useRef<HTMLInputElement | null>(null);
  useEffect(()=>{
    inputRef1.current?.focus()
  },[])

  function genrateOtp(){
    let otp= ''
    for(let i=0; i<4; i++){
      otp += (Math.floor(Math.random()*10))
    }
    setOtp(otp)  
  }

   function handleInput(index:number, e: React.KeyboardEvent<HTMLInputElement>){
    console.log(index)
   
    const key =  parseInt(e.key)
    if(!Number.isNaN(key)){
      const arr = [...digits]
      arr[index] = String(key);
      setDigits(arr)
    }
    if(e.key == 'Backspace'){
      const arr = [...digits]
      arr[index] = '';
      // setDigits((prev)=> prev.slice(0, -1))
      setDigits(arr)
      if(index == 3 ){
        inputRef3.current?.focus()
      }
      if(index == 2){
        inputRef2.current?.focus()
      }
      if(index == 1){
        inputRef1.current?.focus()
      }
    }
     if(index == 0 && !Number.isNaN(key)){
      inputRef2.current?.focus()
    }
    if(index == 1 && !Number.isNaN(key)){
      inputRef3.current?.focus()
    }
    if(index == 2 && !Number.isNaN(key)){
      inputRef4.current?.focus()
    }   
   }

   function verifyOtp(){
    if(otp == digits.join('')){
      setLogin(true)
      
    }
   }
  return (
    <>
    <h1>
      github action
    </h1>
    <p>{otp}</p>
    <div >
    <input ref={inputRef1} onKeyDown={(e)=> handleInput(0,e)} value={digits[0]}  name='otpInput'  type="text" style={{width:"20px", height:"20px"}} /> 
    <input ref={inputRef2} onKeyDown={(e)=> handleInput(1,e)} name='otpInput' value={digits[1]}  type="text" style={{width:"20px", height:"20px"}} /> 
    <input ref={inputRef3} onKeyDown={(e)=> handleInput(2,e)} name='otpInput' value={digits[2]} type="text" style={{width:"20px", height:"20px"}} /> 
    <input ref={inputRef4} onKeyDown={(e)=> handleInput(3,e)} name='otpInput' value={digits[3]} type="text" style={{width:"20px", height:"20px"}} /> 
    </div>
    <button onClick={()=> genrateOtp()}>Get Otp</button>
    <button onClick={()=> verifyOtp()}>verify otp</button>
    {isLogin ? <h1>Login successfully</h1> : <h1>Enter valid otp</h1>}
    </>
  )
}

export default OtpVisitor
