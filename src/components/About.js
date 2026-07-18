import React  from 'react'

export default function About(props) {
    let myStyle={
      color:props.mode==='dark'?'white':'#0a213e',
      backgroundColor:props.mode==='dark'?'rgb(75, 82, 88)':'white',
      fontFamily:'"Inter", "Segoe UI", sans-serif',
      fontSize: '17px'
      
    }
  return (
  
    <div className="container" style={{color:props.mode==='dark'?'white':'#042745'}}>
          <h1 className='my-3'>About Us</h1>
    <div>
      <div className="accordion" id="accordionExample"  style={myStyle}>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne" >
       <strong> Navigation & Settings Section</strong>
      </button>
    </h2>
    <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
      <div className="accordion-body" style={myStyle}>
        This header area acts as the main navigation hub for the web application, providing users with a clear and structured way to interact with the site layout. It displays the project name TextToolkit prominently on the far left side to establish clean and immediate branding for the utility tool. The inclusion of navigation links for Home and About US allows users to easily switch between different pages and find more information about the application. A toggle switch labeled Enable DarkMode is located on the top right corner to give users the flexibility to change the visual theme instantly. Overall, this section provides a modern, clean interface wrapper that enhances the user experience right from the very top of the web page.
        </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
        <strong>Text Input & Manipulation Section</strong>
      </button>
    </h2>
    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body"style={myStyle}>
This serves as the functional core of the application where users interact directly with their raw text to perform various formatting tasks. A large, clean textarea box is provided in the center with the placeholder "ENTER TEXT HERE" to guide users on where to type or paste their content. Five primary action buttons are aligned horizontally directly underneath the text input area to offer quick and efficient formatting tools. These buttons allow users to convert text to uppercase, change it to lowercase, clear all the contents inside the box, or copy the final text. A final utility button helps clean up formatting by removing any extra spaces, making it an excellent tool for quick and seamless text editing.

      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
       <strong>Analytics & Preview Section</strong>
      </button>
    </h2>
    <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body" style={myStyle}>
This final section is dedicated to providing real-time data analysis and feedback on the inputted text as the user types or modifies it. It features a "Your summary" heading that displays live counts of words and characters so users can track length requirements effortlessly. An estimated reading time is calculated dynamically, showing a precise metric such as "0.024 Minutes read" based on the amount of text present. A "Preview" heading is included at the bottom to mirror the text formatting live and show exactly how the finalized output looks. This helps users review their changes instantly without needing to copy the text elsewhere, rounding out a highly practical text processing app.
      </div>
    </div>
  </div>
</div>
    </div>
    </div>
  )
}
