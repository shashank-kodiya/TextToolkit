import React, { useState } from "react";

export default function TextForm(props) {
  const handleUpclick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to UPPERCASE", "success");
  };

  const handlelowclick = () => {
    let newText2 = text.toLowerCase();
    setText(newText2);
    props.showAlert("Converted to lowercase", "success");
  };
  const handleOnchange = (event) => {
    setText(event.target.value);
  };

  const handleonclear = () => {
    let newText = "";
    setText(newText);
  };
  const handleCopy = () => {
    let text = document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
    props.showAlert("Copied to keyboard", "success");
    document.getSelection().removeAllRanges();
  };

  const RemoveExtraSpaces = () => {
    let newText = text.split(/\s+/);
    setText(newText.join(" "));
    props.showAlert("Removing Extra spaces", "success");
  };

  let myDesign = {
    backgroundColor: "#5e2e1f",
    border: "none",
    boxShadow: "0 2px 4px rgba(14, 164, 251, 0.1)",
    fontWeight: "600",
    fontFamily: '"Poppins", "Segoe UI", sans-serif',
    letterSpacing: "0.3px",
  };

  const [text, setText] = useState("enter text here");
  return (
    <>
      <div
        className="container"
        style={{ color: props.mode === "dark" ? "white" : "black" }}
      >
        <h1 className="mb-3">{props.heading}</h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            value={text}
            onChange={handleOnchange}
            style={{
              backgroundColor: props.mode === "dark" ? "#343a40" : "white",
              color: props.mode === "dark" ? "white" : "black",
            }}
            id="myBox"
            rows="9"
          ></textarea>
        </div>

        <button
          className="btn mx-2 my-1 custom-btn-fill text-white"
          style={myDesign}
          onClick={handleUpclick}>
          Convert to Uppercase
        </button>
        <button
          className="btn mx-2 my-1 custom-btn-fill text-white"
          style={myDesign}
          onClick={handlelowclick}>
          Convert to Lowercase
        </button>
              <button
          className="btn mx-2 my-1 custom-btn-fill text-white"
          style={myDesign}
          onClick={handleonclear}>
          Clear All Text
        </button>
              <button
          className="btn mx-2 my-1 custom-btn-fill text-white"
          style={myDesign}
          onClick={handleCopy}>
          Copy the Text
        </button>
              <button
          className="btn mx-2 my-1 custom-btn-fill text-white"
          style={myDesign}
          onClick={RemoveExtraSpaces}>
          Remove Extra Spaces
        </button>
      </div>
      <div
        className="container my-3"
        style={{ color: props.mode === "dark" ? "white" : "black" }}
      >
        <h1 style={{ fontFamily: '"Inter", "Segoe UI", sans-serif' }}>
          Your summary
        </h1>
        <p
          style={{
            fontFamily: '"Roboto Mono", "Fira Code", monospace',
            fontSize: "20px",
          }}
        >
          {" "}
          {
            text.split(/\s+/).filter((element) => {
              return element.length !== 0;
            }).length
          }{" "}
          words and {text.length} characters
        </p>
        <p
          style={{
            fontFamily: '"Roboto Mono", "Courier New", monospace',
            fontSize: "18px",
          }}
        >
          {0.008 *
            text.split(" ").filter((element) => {
              return element.length !== 0;
            }).length}{" "}
          Mintes To Read{" "}
        </p>
        <h2 style={{ fontFamily: '"Inter", "Segoe UI", sans-serif' }}>
          Preview
        </h2>
        <p
          style={{
            fontFamily: '"Montserrat", "Helvetica", sans-serif',
            fontSize: "18px",
            fontWeight: "500",
          }}
        >
          {text.length > 0 ? text : "Nothing To Preview"}
        </p>
      </div>
    </>
  );
}
