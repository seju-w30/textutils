import React, { useState } from 'react'


export default function TextForm(props) {
    const handleUpclick=()=>
    {
       let newText=text.toUpperCase();
       setText(newText);
       props.showAlert("Converted to Uppercase", "success");

    }
    const handleLowerclick=()=>
    {
       let newText=text.toLowerCase();
       setText(newText);
      props.showAlert("Converted to Lowercase", "success");
    }

    const handleOnChange=(event)=>
    {
        setText(event.target.value);
    }

    const handlecopy=()=>
    {
      var text=document.getElementById("mybox");
      text.select();
      text.setSelectionRange(0,9999);
      navigator.clipboard.writeText(text.value);
    }

    const handleExtraSpaces=()=>
    {
      let newText=text.split(/[ ]+/);
      setText(newText.join(" "))
    }

  const [text, setText] = useState("Enter The Text");

  return (
    <>
    <div>
      {/* ADDED backgroundColor so surrounding block follows body in dark mode */}
      <div
        className="mb-3"
        style={{
          color: props.mode === 'dark' ? 'white' : '#042743',
          backgroundColor: props.mode === 'dark' ? '#042743' : 'white'
        }}
        id="mybox"
      >

        <h1>{props.heading}</h1>

        <label htmlFor="mybox" className="form-label"></label>
        <textarea 
          className="form-control"
          value={text}
          onChange={handleOnChange}
          /* CHANGED: textarea background + text color for proper dark mode */
          style={{
            backgroundColor: props.mode === 'dark' ? '#0d3b5b' : 'white',
            color: props.mode === 'dark' ? 'white' : 'black'
          }}
          id="mybox" 
          rows="8"
        ></textarea>
      </div>

      <button className="btn btn-primary me-2" onClick={handleUpclick}>convert to uppercase</button>
      <button className="btn btn-primary" onClick={handleLowerclick}>convert to lowercase</button>
      <button className="btn btn-primary me-2" onClick={handlecopy}>copy text</button>
      <button className="btn btn-primary me-2" onClick={handleExtraSpaces}>Handle Spaces</button>
    </div>

    {/* ADDED backgroundColor so summary container also follows body in dark mode */}
    <div className="container my-3" style={{color:props.mode === 'dark' ? 'white' : '#042743', backgroundColor: props.mode === 'dark' ? '#042743' : 'white'}}>
      <h1>Your Text Summary</h1>
      <p>{text.split(" ").length} words and char {text.length}</p>
      <p>{0.008* text.split(" ").length} minutes read</p>
      <h2>Preview</h2>
      <p>{text.length>0?text:"enter something to preview"}</p>
    </div>
    </>
  );
}
