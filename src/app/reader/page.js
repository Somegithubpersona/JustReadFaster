  "use client"
  import {useState, useRef, useEffect} from "react"

  
  export default function Reader() {

    
    
    const [readtext, setText] = useState("")

    const [gettext, setGettext] = useState([])

    const [getwpm, setGetwpm] = useState(300)

    const [isRunning, setIsRunning] = useState(false)

    useEffect(() => {
      setGettext(localStorage.getItem("readtext")?.split(" ") || [])
      setGetwpm(localStorage.getItem("howmanywords") || 300)
    }, []) 

    let calculation = 60000/Number(getwpm)

    let counter = useRef(0)
    let Flashinterval = useRef(null)
    //calculating word length and everything




    function findmiddleletter(word) {
      
      if (word.length === 1) {
        return(
          <span className = "absolute text-red-500 inline-flex items-center justify-center">{word}</span>
        )
      }

      let middleletter = Math.floor((word.length/2)-1)
      let Middle =(word[middleletter])
      let Before = (word.slice(0, middleletter))
      let After = (word.slice(middleletter+1))
      return(
        <span className="relative inline-flex item" >
          <span className="absolute right-full pl-0.5">{Before}</span>
          <span className="text-red-500">{Middle}</span>
          <span className="absolute left-full pl-0.5">{After}</span>
        </span>
          )
            

    }
    
    
    function FlashWord() {
      clearInterval(Flashinterval.current)
      counter.current = 0
      
      
      setIsRunning(true)
      Flashinterval.current = setInterval(() => {

        setText(gettext[counter.current])
        counter.current++
        if (counter.current > gettext.length) {
          setText("")
          clearInterval(Flashinterval.current)
          setIsRunning(false)
        }
      }, calculation)
    }
    
    





    return (
    <div className = "min-h-screen flex flex-col items-center justify-center bg-black-900">{isRunning || (<p className = "relative text-2xl text-amber-400 h-40 w-60"> Ready? </p>)}
    <h1 className = "font-source absolute text-6xl md:text-8xl font-bold h-40 w-80 text-center">
      {findmiddleletter(readtext)}
    </h1>  
      {isRunning || (
        <button className = "absolute center text-amber-50 hover:text-amber-400 text-6xl md:text-8xl font-bold h-40 w-80 text-center" onClick={FlashWord} disabled={isRunning}>
          START
        </button>
      )}

    </div>
    )
  }