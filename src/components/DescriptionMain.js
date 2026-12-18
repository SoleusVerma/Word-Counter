import React from 'react'

export default function Description() {
  return (
    <div className='container border border-dark rounded my-3'>
      <div className="accordion" id="accordionExample">
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
              About WordWise
            </button>
          </h2>
          <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
            <div className="accordion-body">
              <strong> 
                WordWise is a simple yet powerful text analysis tool designed to help you write smarter and more efficiently. Whether you're writing an essay, preparing an assignment, creating content, or drafting an article, WordWise helps you keep track of your text effortlessly.
                With real-time word counting, character analysis, sentence and paragraph counting, and estimated reading time, you can better understand and manage your writing.
                Our goal is to make text analysis quick, easy, and accessible to everyone.
                *Write better. Count smarter. Stay productive!*
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
