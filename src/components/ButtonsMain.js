import React, {useRef} from 'react'
//{useRef} - to store values that we want to keep between renders.
//when react re-renders a component normal variables are initialized again.
//thats why we use {useRef}.

export default function Buttons({text, setText}) {

  const undoStack = useRef([]); // undo stack stores previous versions of your text
  const redoStack = useRef([]); // redo stack stores the versions of text that you have undone

  const saveHistory = () => {
    undoStack.current.push(text); //it saves the text in the undo stack.
    redoStack.current = []; //it clears the redo history because you have made a new change.
  }

  const updateText = (newText) => { //helper function
    if (newText === text) return; //if the new text is same as the current text, do nothing.
    saveHistory(); //save the current text in the undo stack before updating it.
    setText(newText); //update the text with the new text.
  }

  const titleCase = () => { //Capitalizes the first letter of each word. 
    let titleText = text.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
    updateText(titleText);
  } 

  const sentenceCase = () => { //Capitalizes the first letter of sentences
    let sentenceText = text.toLowerCase().replace(/(^\s*\w|[.!?]+\s*\w)/gm, (char) => char.toUpperCase());
    updateText(sentenceText);
  }

  const capitalizeFirstLetter = () => { //Capitalizes the first character of entire text
    let titleText = text.charAt(0).toUpperCase() + text.slice(1);
    updateText(titleText);
  } 

  const reverseText = () => { //Reverses the entire text
    let reversedText = text.split("").reverse().join("");
    updateText(reversedText);
  } 

  const reverseWords = () => { //Reverses the order of words
    let reversedWords = text.split(" ").reverse().join(" ");
    updateText(reversedWords);
  } 

  const removeExtraSpace = () => { //Removes unnecessary spaces
    let cleanedText = text.replace(/\s+/g, " ").trim();
    updateText(cleanedText);
  } 

  const removeLineBreaks = () => { //Converts multiple lines into one
    let singleLineText = text.replace(/\r?\n/g, " ").trim();
    updateText(singleLineText);
  } 

  const removeDuplicateLines = () => { //Removes repeated/duplicate lines
    let uniqueLines = [...new Set(text.split(/\r?\n/g))].join("\n");
    updateText(uniqueLines);
  } 

  const sortAZ = () => { //Sorts lines alphabetically. Case Sensitive.
    let ascendingText = text.split(/\n/g).sort().join("\n");
    updateText(ascendingText);
  } 

  const sortZA = () => { //Sorts lines in reverse alphabetical order
    let descendingText = text.split(/\n/g).sort().reverse().join("\n");
    updateText(descendingText);
  } 

  const trimText = () => { //Removes spaces from the beginning and end
    let newText = text.trim();
    updateText(newText);
  } 

  const removeSpecialChar = () => { //Removes special symbols
    let specialText = text.replace(/\W+/g, " ");
    updateText(specialText);
  } 
  
  const wordCounter = () => { //Total words in the text area
    let words = text.trim().split(/\s+/g);
    return text.trim() ? words.length : 0;
  }

  const charCounter1 = () => { //Total characters including spaces
    let textLength = text.length;
    return textLength;
  }

  const charCounter2 = () => { //Total characters excluding spaces 
    let textWithoutSpaces = text.replace(/\s/g, "").length;
    return textWithoutSpaces;
  }

  const letterCounter = () => { //Alphabetic letters
    let letters = text.match(/[a-zA-Z]/g);
    return letters ? letters.length : 0;
  } 

  const numberCounter = () => { //Numeric digits 
    let numbers = text.match(/\d/g);
    return numbers ? numbers.length : 0;
  } 

  const paragraphCounter = () => { //Total paragraphs
    let paragraph = text.split(/\n\s*\n/g).filter(p => p.trim() !== "");
    return paragraph ? paragraph.length : 0;
  } 

  const sentenceCounter = () => { //Total sentences
    let sentence = text.split(/.*?\./g)
    return sentence ? sentence.length - 1 : 0;
  } 

  const spaceCounter = () => { //Total spaces
    let space = text.match(/\s/g);
    return space ? space.length : 0;
  } 

  const lineCounter = () => { //Total lines
    let line = text.split(/\n/g);
    return line ? line.length : 0;
  } 

  const specialCharCounter = () => { //Special symbols
    let specialChar = text.match(/[^a-zA-Z0-9\s]/g);
    return specialChar ? specialChar.length : 0;
  } 

  const vowelCounter = () => { //Vowels
    let vowels = text.match(/[aeiouAEIOU]/g);
    return vowels ? vowels.length : 0;
  } 
  const consonantCounter = () => { //Consonants
    let consonants = text.match(/[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/g);
    return consonants ? consonants.length : 0;
  } 
  const longestWordFinder = () => {
    let longWord = text.split(/\s+/g);
    return longWord;
  } //Finds the longest word
  const shortestWordFinder = () => {} //Finds the shortest word
  const readingTime = () => { //Estimated reading time
    let readTime = wordCounter() / 200; //Average reading speed is 200 words per minute
    return readTime; //Returns the reading time in minutes with two decimal places
  } 
  // const speakingTime = () => {} //Estimated speech duration
  // const uniqueWord = () => {} //Distinct words
  const duplicateWord = () => {} //Repeated words
  const averageWordLength = () => {} //Average length of words
  const cut = () => {} //Removes selected text and copies it
  const copy = () => {} //Copies selected text
  const paste = () => {} //Pastes copied text
  const undo = () => {} //Reverses the last change
  const redo = () => {} //Restores an undone change
  const deleteText = () => {} //Deletes selected text
  const selectAll = () => {} //Selects all text
  const findText = () => {} //Searches for specific words
  const replaceText = () => {} //Replaces one word with another
  const clearAll = () => {} //Clears the entire text area
  const downloadText = () => {} //Downloads text as a TXT file
  const printText = () => {} //Prints the written text
  const clearText = () => { //this function clears all the text from the text area.
    if(text.length === 0) return;
    updateText("");
  }

  const unDo = () => { //this function undo your last action.
    if(undoStack.current.length > 0) {
      redoStack.current.push(text);
      setText(undoStack.current.pop());
    }
  }

  const reDo = () => { //this function redo your last action that you undid.
    if(redoStack.current.length > 0){
      undoStack.current.push(text);
      setText(redoStack.current.pop());
    }
    
  }

  const upperCase = () => { //this function converts all the alphabets and letters to uppercase
    let upperText = text.toUpperCase();
    updateText(upperText);
  }

  const lowerCase = () => { //this function converts all the alphabets and letters to lowercase.
    let lowerText = text.toLowerCase();
    updateText(lowerText);
  }

  const toggleCase = () => {} //Changes uppercase to lowercase and vice versa

  return (
    <div className="container my-3 d-flex flex-wrap">

      <div className="dropdown">
        <button className="btn btn-dark dropdown-toggle mx-2" data-bs-toggle="dropdown">Edit
          <ul className="dropdown-menu">
              <li><button className="dropdown-item">Cut</button></li>
              <li><button className="dropdown-item">Copy</button></li>
              {/* <li><hr className="dropdown-divider"/></li> */}
              <li><button className="dropdown-item">Paste</button></li>
              <li><button className="dropdown-item">Delete</button></li>
          </ul>
        </button>
      </div>
        <button type="button" className="btn btn-dark mx-2" onClick={titleCase}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={sentenceCase}>Convert to Sentence Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={capitalizeFirstLetter}>Capitalize First Letter</button>
        <button type="button" className="btn btn-dark mx-2" onClick={reverseText}>Reverse Text</button>
        <button type="button" className="btn btn-dark mx-2" onClick={reverseWords}>Reverse Words</button>
        <button type="button" className="btn btn-dark mx-2" onClick={removeExtraSpace}>Remove Extra Spaces</button>
        <button type="button" className="btn btn-dark mx-2" onClick={removeLineBreaks}>Remove Line Breaks</button>
        <button type="button" className="btn btn-dark mx-2" onClick={removeDuplicateLines}>Remove Duplicate Lines</button>
        <button type="button" className="btn btn-dark mx-2" onClick={sortAZ}>Sort A-Z</button>
        <button type="button" className="btn btn-dark mx-2" onClick={sortZA}>Sort Z-A</button>
        <button type="button" className="btn btn-dark mx-2" onClick={trimText}>Trim Text</button>
        <button type="button" className="btn btn-dark mx-2" onClick={removeSpecialChar}>Remove Special Characters</button>
        <button type="button" className="btn btn-dark mx-2" onClick={wordCounter}>Word Count</button>
        <button type="button" className="btn btn-dark mx-2" onClick={charCounter1}>Character Count</button>
        <button type="button" className="btn btn-dark mx-2" onClick={charCounter2}>Character Count (No Spaces)</button>
        <button type="button" className="btn btn-dark mx-2" onClick={letterCounter}>Letter Count</button>
        <button type="button" className="btn btn-dark mx-2" onClick={numberCounter}>Number Count</button>
        <button type="button" className="btn btn-dark mx-2" onClick={paragraphCounter}>Paragraph Count</button>
        <button type="button" className="btn btn-dark mx-2" onClick={sentenceCounter}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={spaceCounter}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={lineCounter}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={specialCharCounter}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={vowelCounter}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={consonantCounter}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={longestWordFinder}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={shortestWordFinder}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={readingTime}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={speakingTime}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={uniqueWord}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={duplicateWord}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={averageWordLength}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={cut}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={copy}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={paste}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={undo}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={redo }>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={selectAll}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={findText}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={replaceText}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={clearAll}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={downloadText}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={printText}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={deleteText}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={toggleCase}>Convert to Title Case</button>
        <button type="button" className="btn btn-dark mx-2" onClick={clearText}>Clear</button>
        <button type="button" className="btn btn-secondary mx-2" onClick={unDo}>Undo</button>
        <button type="button" className="btn btn-success mx-2" onClick={reDo}>Redo</button>
        <button type="button" className="btn btn-danger mx-2" onClick={upperCase}>Uppercase</button>
        <button type="button" className="btn btn-warning mx-2" onClick={lowerCase}>Lowercase</button>
    </div>
  )
}