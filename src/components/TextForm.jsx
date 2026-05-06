import { useState } from "react"
export default function TextForm(props) {
    const [text, setText] = useState('Enter text here');
    function wordCount(){
        let txt=text.trim().replaceAll('\n',' ');
        txt=txt.split(' ');
       txt=txt.filter((word)=>(word !=''));
       return txt.length;
    }
    const copyText = () => {
    navigator.clipboard.writeText("Hello World");
    alert("Copied!");
  };
  return (
    <>
        <div className="container " style={{color:props.mode?"white":"black"}}>
            <div className="mb-3  my-3" >
                <h1>{props.heading} </h1>
                <textarea className="form-control" value={text} onChange={(event)=>{setText(event.target.value);wordCount();}} id="mybox" rows="8"></textarea>
            </div>
            <button className="btn btn-primary mx-1" onClick={()=>{setText(text.toUpperCase());}}>To Uppercase</button>
            <button className="btn btn-primary mx-2" onClick={()=>{setText(text.toLowerCase())}}>To Lowere</button>
            <button className="btn btn-primary " onClick={()=>{setText('')}}>Clear Text</button>
            <button className="btn btn-primary mx-2" onClick={()=>copyText()}>Copy Text</button>
            <button className="btn btn-primary ">Remove Extra Spaces</button>
        </div>
        <div className="container my-3" style={{color:props.mode?"white":"black"}} >
            <h1>Your Text Summary</h1>
            <p> words {wordCount()} and {text.length} characters</p>
        </div>
    </>
  )
}
